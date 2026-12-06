import { createRule } from "@/utils/create-rule";
import { Check, Extract, type TSESTreeFunction } from "@eslint-react/ast";
import * as core from "@eslint-react/core";
import { type RuleContext, type RuleFeature, type RuleListener, getText } from "@eslint-react/eslint";
import { getSettingsFromContext } from "@eslint-react/shared";
import { isInitializedFromReact } from "@eslint-react/var";
import { AST_NODE_TYPES as AST, type TSESTree } from "@typescript-eslint/types";
import type { RuleFix, RuleFixer } from "@typescript-eslint/utils/ts-eslint";
import { compare } from "compare-versions";
import { P, match } from "ts-pattern";

export const RULE_NAME = "no-forward-ref";

export const RULE_FEATURES = [
  "MOD",
] as const satisfies RuleFeature[];

export type MessageID =
  | "default"
  | "suggest";

export default createRule<[], MessageID>({
  meta: {
    type: "suggestion",
    docs: {
      description: "Replaces usage of 'forwardRef' with passing 'ref' as a prop.",
    },
    fixable: "code",
    hasSuggestions: true,
    messages: {
      default: "In React 19, 'forwardRef' is no longer necessary. Pass 'ref' as a prop instead.",
      suggest: "Replace 'forwardRef' with passing 'ref' as a prop.",
    },
    schema: [],
  },
  name: RULE_NAME,
  create,
});

export function create(context: RuleContext<MessageID, []>): RuleListener {
  // Fast path: skip if `forwardRef` is not present in the file
  if (!context.sourceCode.text.includes("forwardRef")) {
    return {};
  }
  const { version } = getSettingsFromContext(context);
  // Skip if React version is less than 19.0.0
  if (compare(version, "19.0.0", "<")) {
    return {};
  }
  return {
    CallExpression(node) {
      if (!core.isForwardRefCall(context, node)) {
        return;
      }
      const id = core.getFunctionId(node);
      const suggest = couldFix(context, node)
        ? [
          {
            fix: buildFix(context, node),
            messageId: "suggest" as const,
          },
        ]
        : [];
      context.report({
        messageId: "default",
        node: id ?? node,
        suggest,
      });
    },
  };
}

/**
 * Check whether the callee refers to React's `forwardRef`, which is a prerequisite
 * for auto-fixing the call by replacing the usage of `forwardRef` with passing
 * `ref` as a prop
 *
 * @param context The rule context object
 * @param node The CallExpression node to check
 * @returns True if the callee is `forwardRef` or `React.forwardRef` initialized from React, false otherwise
 */
function couldFix(context: RuleContext, node: TSESTree.CallExpression) {
  const { importSource } = getSettingsFromContext(context);
  const initialScope = context.sourceCode.getScope(node);
  // Check if the callee is `forwardRef` or `React.forwardRef`
  const callee = Extract.unwrap(node.callee);
  switch (callee.type) {
    case AST.Identifier:
      return isInitializedFromReact(callee.name, initialScope, importSource);
    case AST.MemberExpression:
      return Check.isIdentifier(callee.object)
        && isInitializedFromReact(callee.object.name, initialScope, importSource);
    default:
      return false;
  }
}

/**
 * Generates the fix for the `forwardRef` call
 * @param context The rule context
 * @param node The `forwardRef` call expression
 * @returns A fixer function that applies the changes
 */
function buildFix(context: RuleContext, node: TSESTree.CallExpression): (fixer: RuleFixer) => RuleFix[] {
  return (fixer) => {
    const [componentNode] = node.arguments;
    if (componentNode == null || !Check.isFunction(componentNode)) {
      return [];
    }
    // An arrow function needs parentheses to stay the operand of a type assertion (ex: `forwardRef(() => null) as Component`)
    const parens = componentNode.type === AST.ArrowFunctionExpression && Check.isTypeAssertionExpression(node.parent);
    return [
      // Unwrap component from forwardRef call
      fixer.replaceTextRange([node.range[0], componentNode.range[0]], parens ? "(" : ""),
      fixer.replaceTextRange([componentNode.range[1], node.range[1]], parens ? ")" : ""),
      // Update component props and ref arguments to match the new signature
      ...buildFixForComponentProps(
        context,
        fixer,
        componentNode,
        node.typeArguments?.params ?? [],
      ),
    ] as const;
  };
}

/**
 * Generates fixes for the component's props and ref arguments
 * @param context The rule context
 * @param fixer The rule fixer
 * @param node The function component node
 * @param typeArguments The type arguments from the `forwardRef` call
 * @returns An array of fixes for the component's signature
 */
function buildFixForComponentProps(context: RuleContext, fixer: RuleFixer, node: TSESTreeFunction, typeArguments: TSESTree.TypeNode[]) {
  const [arg0, arg1] = node.params;
  const [typeArg0, typeArg1] = typeArguments;
  if (arg0 == null) {
    const openParen = context.sourceCode.getFirstToken(node, { filter: (t) => t.value === "(" });
    if (openParen == null) return [];
    if (typeArg0 == null || typeArg1 == null) {
      return [];
    }
    const typeArg0Text = getText(context, typeArg0);
    const typeArg1Text = getText(context, typeArg1);
    return [
      fixer.insertTextAfter(openParen, `{ ref }: ${typeArg1Text} & { ref?: React.RefObject<${typeArg0Text} | null> }`),
    ];
  }
  // Determines how to spread or list props from the first argument
  const fixedArg0Text = match(arg0)
    .with({ type: AST.Identifier }, (n) => `...${n.name}`)
    .with({ type: AST.ObjectPattern }, (n) => n.properties.map(getText(context)).join(", "))
    .otherwise(() => null);
  // Determines the new `ref` prop text
  const fixedArg1Text = match(arg1)
    .with(P.nullish, () => "ref")
    .with({ type: AST.Identifier, name: "ref" }, () => "ref")
    .with({ type: AST.Identifier, name: P.string }, (n) => `ref: ${n.name}`)
    .otherwise(() => null);
  if (fixedArg0Text == null || fixedArg1Text == null) {
    return [];
  }
  // If no type arguments, keep the types annotated on the parameters, if any (ex: `(props: Props, ref: Ref<T>)`)
  if (typeArg0 == null || typeArg1 == null) {
    const propsType = arg0.type === AST.Identifier || arg0.type === AST.ObjectPattern ? arg0.typeAnnotation : null;
    const refType = arg1?.type === AST.Identifier ? arg1.typeAnnotation : null;
    return [
      fixer.replaceText(
        arg0,
        [
          "{",
          fixedArg1Text + ",",
          fixedArg0Text,
          ...propsType == null
            ? ["}"]
            : [
              "}:",
              getText(context, propsType.typeAnnotation),
              "&",
              "{",
              `ref?:`,
              refType == null ? "React.Ref<unknown>" : getText(context, refType.typeAnnotation),
              "}",
            ],
        ].join(" "),
      ),
      ...arg1 == null
        ? []
        : [fixer.remove(arg1), fixer.removeRange([arg0.range[1], arg1.range[0]])],
    ] as const;
  }
  // If type arguments exist, update props and add types
  const typeArg0Text = getText(context, typeArg0);
  const typeArg1Text = getText(context, typeArg1);
  return [
    fixer.replaceText(
      arg0,
      [
        "{",
        fixedArg1Text + ",",
        fixedArg0Text,
        "}:",
        typeArg1Text,
        "&",
        "{",
        `ref?:`,
        `React.RefObject<${typeArg0Text} | null>`,
        "}",
      ].join(" "),
    ),
    ...arg1 == null
      ? []
      : [fixer.remove(arg1), fixer.removeRange([arg0.range[1], arg1.range[0]])],
  ] as const;
}
