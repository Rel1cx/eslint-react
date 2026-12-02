[@eslint-react/ast](../../../../README.md) / [Check](../README.md) / isOneOf

# Variable: isOneOf

```ts
const isOneOf: <NodeTypes>(nodeTypes: NodeTypes) => (node: Node | null | undefined) => node is
  | Extract<AccessorPropertyComputedName, { type: NodeTypes[number] }>
  | Extract<AccessorPropertyNonComputedName, { type: NodeTypes[number] }>
  | Extract<ArrayExpression, { type: NodeTypes[number] }>
  | Extract<ArrayPattern, { type: NodeTypes[number] }>
  | Extract<ArrowFunctionExpressionWithBlockBody, { type: NodeTypes[number] }>
  | Extract<ArrowFunctionExpressionWithExpressionBody, { type: NodeTypes[number] }>
  | Extract<AssignmentExpression, { type: NodeTypes[number] }>
  | Extract<AssignmentPattern, { type: NodeTypes[number] }>
  | Extract<AwaitExpression, { type: NodeTypes[number] }>
  | Extract<PrivateInExpression, { type: NodeTypes[number] }>
  | Extract<SymmetricBinaryExpression, { type: NodeTypes[number] }>
  | Extract<BlockStatement, { type: NodeTypes[number] }>
  | Extract<BreakStatement, { type: NodeTypes[number] }>
  | Extract<CallExpression, { type: NodeTypes[number] }>
  | Extract<CatchClause, { type: NodeTypes[number] }>
  | Extract<ChainExpression, { type: NodeTypes[number] }>
  | Extract<ClassBody, { type: NodeTypes[number] }>
  | Extract<ClassDeclarationWithName, { type: NodeTypes[number] }>
  | Extract<ClassDeclarationWithOptionalName, { type: NodeTypes[number] }>
  | Extract<ClassExpression, { type: NodeTypes[number] }>
  | Extract<ConditionalExpression, { type: NodeTypes[number] }>
  | Extract<ContinueStatement, { type: NodeTypes[number] }>
  | Extract<DebuggerStatement, { type: NodeTypes[number] }>
  | Extract<Decorator, { type: NodeTypes[number] }>
  | Extract<DoWhileStatement, { type: NodeTypes[number] }>
  | Extract<EmptyStatement, { type: NodeTypes[number] }>
  | Extract<ExportAllDeclaration, { type: NodeTypes[number] }>
  | Extract<ExportDefaultDeclaration, { type: NodeTypes[number] }>
  | Extract<ExportNamedDeclarationWithoutSourceWithMultiple, { type: NodeTypes[number] }>
  | Extract<ExportNamedDeclarationWithoutSourceWithSingle, { type: NodeTypes[number] }>
  | Extract<ExportNamedDeclarationWithSource, { type: NodeTypes[number] }>
  | Extract<ExportSpecifierWithIdentifierLocal, { type: NodeTypes[number] }>
  | Extract<ExportSpecifierWithStringOrLiteralLocal, { type: NodeTypes[number] }>
  | Extract<ExpressionStatement, { type: NodeTypes[number] }>
  | Extract<ForInStatement, { type: NodeTypes[number] }>
  | Extract<ForOfStatement, { type: NodeTypes[number] }>
  | Extract<ForStatement, { type: NodeTypes[number] }>
  | Extract<FunctionDeclarationWithName, { type: NodeTypes[number] }>
  | Extract<FunctionDeclarationWithOptionalName, { type: NodeTypes[number] }>
  | Extract<FunctionExpression, { type: NodeTypes[number] }>
  | Extract<Identifier, { type: NodeTypes[number] }>
  | Extract<IfStatement, { type: NodeTypes[number] }>
  | Extract<ImportAttribute, { type: NodeTypes[number] }>
  | Extract<ImportDeclaration, { type: NodeTypes[number] }>
  | Extract<ImportDefaultSpecifier, { type: NodeTypes[number] }>
  | Extract<ImportExpression, { type: NodeTypes[number] }>
  | Extract<ImportNamespaceSpecifier, { type: NodeTypes[number] }>
  | Extract<ImportSpecifier, { type: NodeTypes[number] }>
  | Extract<JSXAttribute, { type: NodeTypes[number] }>
  | Extract<JSXClosingElement, { type: NodeTypes[number] }>
  | Extract<JSXClosingFragment, { type: NodeTypes[number] }>
  | Extract<JSXElement, { type: NodeTypes[number] }>
  | Extract<JSXEmptyExpression, { type: NodeTypes[number] }>
  | Extract<JSXExpressionContainer, { type: NodeTypes[number] }>
  | Extract<JSXFragment, { type: NodeTypes[number] }>
  | Extract<JSXIdentifier, { type: NodeTypes[number] }>
  | Extract<JSXMemberExpression, { type: NodeTypes[number] }>
  | Extract<JSXNamespacedName, { type: NodeTypes[number] }>
  | Extract<JSXOpeningElement, { type: NodeTypes[number] }>
  | Extract<JSXOpeningFragment, { type: NodeTypes[number] }>
  | Extract<JSXSpreadAttribute, { type: NodeTypes[number] }>
  | Extract<JSXSpreadChild, { type: NodeTypes[number] }>
  | Extract<JSXText, { type: NodeTypes[number] }>
  | Extract<LabeledStatement, { type: NodeTypes[number] }>
  | Extract<BigIntLiteral, { type: NodeTypes[number] }>
  | Extract<BooleanLiteral, { type: NodeTypes[number] }>
  | Extract<NullLiteral, { type: NodeTypes[number] }>
  | Extract<NumberLiteral, { type: NodeTypes[number] }>
  | Extract<RegExpLiteral, { type: NodeTypes[number] }>
  | Extract<StringLiteral, { type: NodeTypes[number] }>
  | Extract<LogicalExpression, { type: NodeTypes[number] }>
  | Extract<MemberExpressionComputedName, { type: NodeTypes[number] }>
  | Extract<MemberExpressionNonComputedName, { type: NodeTypes[number] }>
  | Extract<MetaProperty, { type: NodeTypes[number] }>
  | Extract<MethodDefinitionComputedName, { type: NodeTypes[number] }>
  | Extract<MethodDefinitionConstructor, { type: NodeTypes[number] }>
  | Extract<MethodDefinitionNonComputedName, { type: NodeTypes[number] }>
  | Extract<NewExpression, { type: NodeTypes[number] }>
  | Extract<ObjectExpression, { type: NodeTypes[number] }>
  | Extract<ObjectPattern, { type: NodeTypes[number] }>
  | Extract<PrivateIdentifier, { type: NodeTypes[number] }>
  | Extract<Program, { type: NodeTypes[number] }>
  | Extract<ObjectExpressionAccessorComputedName, { type: NodeTypes[number] }>
  | Extract<ObjectExpressionAccessorNonComputedName, { type: NodeTypes[number] }>
  | Extract<ObjectExpressionMethodComputedName, { type: NodeTypes[number] }>
  | Extract<ObjectExpressionMethodNonComputedName, { type: NodeTypes[number] }>
  | Extract<ObjectExpressionPropertyComputedName, { type: NodeTypes[number] }>
  | Extract<ObjectExpressionPropertyNonComputedName, { type: NodeTypes[number] }>
  | Extract<ObjectExpressionPropertyShorthand, { type: NodeTypes[number] }>
  | Extract<ObjectPatternPropertyComputedName, { type: NodeTypes[number] }>
  | Extract<ObjectPatternPropertyNonComputedName, { type: NodeTypes[number] }>
  | Extract<ObjectPatternPropertyShorthand, { type: NodeTypes[number] }>
  | Extract<PropertyDefinitionComputedName, { type: NodeTypes[number] }>
  | Extract<PropertyDefinitionNonComputedName, { type: NodeTypes[number] }>
  | Extract<RestElement, { type: NodeTypes[number] }>
  | Extract<ReturnStatement, { type: NodeTypes[number] }>
  | Extract<SequenceExpression, { type: NodeTypes[number] }>
  | Extract<SpreadElement, { type: NodeTypes[number] }>
  | Extract<StaticBlock, { type: NodeTypes[number] }>
  | Extract<Super, { type: NodeTypes[number] }>
  | Extract<SwitchCase, { type: NodeTypes[number] }>
  | Extract<SwitchStatement, { type: NodeTypes[number] }>
  | Extract<TaggedTemplateExpression, { type: NodeTypes[number] }>
  | Extract<TemplateElement, { type: NodeTypes[number] }>
  | Extract<TemplateLiteral, { type: NodeTypes[number] }>
  | Extract<ThisExpression, { type: NodeTypes[number] }>
  | Extract<ThrowStatement, { type: NodeTypes[number] }>
  | Extract<TryStatement, { type: NodeTypes[number] }>
  | Extract<TSAbstractAccessorPropertyComputedName, { type: NodeTypes[number] }>
  | Extract<TSAbstractAccessorPropertyNonComputedName, { type: NodeTypes[number] }>
  | Extract<TSAbstractKeyword, { type: NodeTypes[number] }>
  | Extract<TSAbstractMethodDefinitionComputedName, { type: NodeTypes[number] }>
  | Extract<TSAbstractMethodDefinitionConstructor, { type: NodeTypes[number] }>
  | Extract<TSAbstractMethodDefinitionNonComputedName, { type: NodeTypes[number] }>
  | Extract<TSAbstractPropertyDefinitionComputedName, { type: NodeTypes[number] }>
  | Extract<TSAbstractPropertyDefinitionNonComputedName, { type: NodeTypes[number] }>
  | Extract<TSAnyKeyword, { type: NodeTypes[number] }>
  | Extract<TSArrayType, { type: NodeTypes[number] }>
  | Extract<TSAsExpression, { type: NodeTypes[number] }>
  | Extract<TSAsyncKeyword, { type: NodeTypes[number] }>
  | Extract<TSBigIntKeyword, { type: NodeTypes[number] }>
  | Extract<TSBooleanKeyword, { type: NodeTypes[number] }>
  | Extract<TSCallSignatureDeclaration, { type: NodeTypes[number] }>
  | Extract<TSClassImplements, { type: NodeTypes[number] }>
  | Extract<TSConditionalType, { type: NodeTypes[number] }>
  | Extract<TSConstructorType, { type: NodeTypes[number] }>
  | Extract<TSConstructSignatureDeclaration, { type: NodeTypes[number] }>
  | Extract<TSDeclareFunctionNoDeclare, { type: NodeTypes[number] }>
  | Extract<TSDeclareFunctionWithDeclare, { type: NodeTypes[number] }>
  | Extract<TSDeclareKeyword, { type: NodeTypes[number] }>
  | Extract<TSEmptyBodyFunctionExpression, { type: NodeTypes[number] }>
  | Extract<TSEnumBody, { type: NodeTypes[number] }>
  | Extract<TSEnumDeclaration, { type: NodeTypes[number] }>
  | Extract<TSEnumMember, { type: NodeTypes[number] }>
  | Extract<TSExportAssignment, { type: NodeTypes[number] }>
  | Extract<TSExportKeyword, { type: NodeTypes[number] }>
  | Extract<TSExternalModuleReference, { type: NodeTypes[number] }>
  | Extract<TSFunctionType, { type: NodeTypes[number] }>
  | Extract<TSImportEqualsNamespaceDeclaration, { type: NodeTypes[number] }>
  | Extract<TSImportEqualsRequireDeclaration, { type: NodeTypes[number] }>
  | Extract<TSImportType, { type: NodeTypes[number] }>
  | Extract<TSIndexedAccessType, { type: NodeTypes[number] }>
  | Extract<TSIndexSignature, { type: NodeTypes[number] }>
  | Extract<TSInferType, { type: NodeTypes[number] }>
  | Extract<TSInstantiationExpression, { type: NodeTypes[number] }>
  | Extract<TSInterfaceBody, { type: NodeTypes[number] }>
  | Extract<TSInterfaceDeclaration, { type: NodeTypes[number] }>
  | Extract<TSInterfaceHeritage, { type: NodeTypes[number] }>
  | Extract<TSIntersectionType, { type: NodeTypes[number] }>
  | Extract<TSIntrinsicKeyword, { type: NodeTypes[number] }>
  | Extract<TSLiteralType, { type: NodeTypes[number] }>
  | Extract<TSMappedType, { type: NodeTypes[number] }>
  | Extract<TSMethodSignatureComputedName, { type: NodeTypes[number] }>
  | Extract<TSMethodSignatureNonComputedName, { type: NodeTypes[number] }>
  | Extract<TSModuleBlock, { type: NodeTypes[number] }>
  | Extract<TSModuleDeclarationGlobal, { type: NodeTypes[number] }>
  | Extract<TSModuleDeclarationModuleWithIdentifierId, { type: NodeTypes[number] }>
  | Extract<TSModuleDeclarationModuleWithStringIdDeclared, { type: NodeTypes[number] }>
  | Extract<TSModuleDeclarationModuleWithStringIdNotDeclared, { type: NodeTypes[number] }>
  | Extract<TSModuleDeclarationNamespace, { type: NodeTypes[number] }>
  | Extract<TSNamedTupleMember, { type: NodeTypes[number] }>
  | Extract<TSNamespaceExportDeclaration, { type: NodeTypes[number] }>
  | Extract<TSNeverKeyword, { type: NodeTypes[number] }>
  | Extract<TSNonNullExpression, { type: NodeTypes[number] }>
  | Extract<TSNullKeyword, { type: NodeTypes[number] }>
  | Extract<TSNumberKeyword, { type: NodeTypes[number] }>
  | Extract<TSObjectKeyword, { type: NodeTypes[number] }>
  | Extract<TSOptionalType, { type: NodeTypes[number] }>
  | Extract<TSParameterProperty, { type: NodeTypes[number] }>
  | Extract<TSPrivateKeyword, { type: NodeTypes[number] }>
  | Extract<TSPropertySignatureComputedName, { type: NodeTypes[number] }>
  | Extract<TSPropertySignatureNonComputedName, { type: NodeTypes[number] }>
  | Extract<TSProtectedKeyword, { type: NodeTypes[number] }>
  | Extract<TSPublicKeyword, { type: NodeTypes[number] }>
  | Extract<TSQualifiedName, { type: NodeTypes[number] }>
  | Extract<TSReadonlyKeyword, { type: NodeTypes[number] }>
  | Extract<TSRestType, { type: NodeTypes[number] }>
  | Extract<TSSatisfiesExpression, { type: NodeTypes[number] }>
  | Extract<TSStaticKeyword, { type: NodeTypes[number] }>
  | Extract<TSStringKeyword, { type: NodeTypes[number] }>
  | Extract<TSSymbolKeyword, { type: NodeTypes[number] }>
  | Extract<TSTemplateLiteralType, { type: NodeTypes[number] }>
  | Extract<TSThisType, { type: NodeTypes[number] }>
  | Extract<TSTupleType, { type: NodeTypes[number] }>
  | Extract<TSTypeAliasDeclaration, { type: NodeTypes[number] }>
  | Extract<TSTypeAnnotation, { type: NodeTypes[number] }>
  | Extract<TSTypeAssertion, { type: NodeTypes[number] }>
  | Extract<TSTypeLiteral, { type: NodeTypes[number] }>
  | Extract<TSTypeOperator, { type: NodeTypes[number] }>
  | Extract<TSTypeParameter, { type: NodeTypes[number] }>
  | Extract<TSTypeParameterDeclaration, { type: NodeTypes[number] }>
  | Extract<TSTypeParameterInstantiation, { type: NodeTypes[number] }>
  | Extract<TSTypePredicateNoAsserts, { type: NodeTypes[number] }>
  | Extract<TSTypePredicateWithAsserts, { type: NodeTypes[number] }>
  | Extract<TSTypeQuery, { type: NodeTypes[number] }>
  | Extract<TSTypeReference, { type: NodeTypes[number] }>
  | Extract<TSUndefinedKeyword, { type: NodeTypes[number] }>
  | Extract<TSUnionType, { type: NodeTypes[number] }>
  | Extract<TSUnknownKeyword, { type: NodeTypes[number] }>
  | Extract<TSVoidKeyword, { type: NodeTypes[number] }>
  | Extract<UnaryExpressionBitwiseNot, { type: NodeTypes[number] }>
  | Extract<UnaryExpressionDelete, { type: NodeTypes[number] }>
  | Extract<UnaryExpressionMinus, { type: NodeTypes[number] }>
  | Extract<UnaryExpressionNot, { type: NodeTypes[number] }>
  | Extract<UnaryExpressionPlus, { type: NodeTypes[number] }>
  | Extract<UnaryExpressionTypeof, { type: NodeTypes[number] }>
  | Extract<UnaryExpressionVoid, { type: NodeTypes[number] }>
  | Extract<UpdateExpression, { type: NodeTypes[number] }>
  | Extract<ConstDeclaration, { type: NodeTypes[number] }>
  | Extract<LetOrVarDeclaredDeclaration, { type: NodeTypes[number] }>
  | Extract<LetOrVarNonDeclaredDeclaration, { type: NodeTypes[number] }>
  | Extract<UsingInForOfDeclaration, { type: NodeTypes[number] }>
  | Extract<UsingInNormalContextDeclaration, { type: NodeTypes[number] }>
  | Extract<VariableDeclaratorDefiniteAssignment, { type: NodeTypes[number] }>
  | Extract<VariableDeclaratorMaybeInit, { type: NodeTypes[number] }>
  | Extract<VariableDeclaratorNoInit, { type: NodeTypes[number] }>
  | Extract<UsingInForOfDeclarator, { type: NodeTypes[number] }>
  | Extract<UsingInNormalContextDeclarator, { type: NodeTypes[number] }>
  | Extract<WhileStatement, { type: NodeTypes[number] }>
  | Extract<WithStatement, { type: NodeTypes[number] }>
  | Extract<YieldNoStarExpression, { type: NodeTypes[number] }>
  | Extract<YieldStarExpression, { type: NodeTypes[number] }> = ASTUtils.isNodeOfTypes;
```

Check if a node is one of the given types.

## Type Parameters

| Type Parameter                                                                                |
| --------------------------------------------------------------------------------------------- |
| <a id="type-parameter-__typenodetypes"></a> `NodeTypes` _extends_ readonly `AST_NODE_TYPES`[] |

## Parameters

| Parameter   | Type        |
| ----------- | ----------- |
| `nodeTypes` | `NodeTypes` |

## Returns

(`node`: `Node` \| `null` \| `undefined`) => node is Extract\<AccessorPropertyComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<AccessorPropertyNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ArrayExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<ArrayPattern, \{ type: NodeTypes\[number\] \}\> \| Extract\<ArrowFunctionExpressionWithBlockBody, \{ type: NodeTypes\[number\] \}\> \| Extract\<ArrowFunctionExpressionWithExpressionBody, \{ type: NodeTypes\[number\] \}\> \| Extract\<AssignmentExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<AssignmentPattern, \{ type: NodeTypes\[number\] \}\> \| Extract\<AwaitExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<PrivateInExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<SymmetricBinaryExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<BlockStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<BreakStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<CallExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<CatchClause, \{ type: NodeTypes\[number\] \}\> \| Extract\<ChainExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<ClassBody, \{ type: NodeTypes\[number\] \}\> \| Extract\<ClassDeclarationWithName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ClassDeclarationWithOptionalName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ClassExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<ConditionalExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<ContinueStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<DebuggerStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<Decorator, \{ type: NodeTypes\[number\] \}\> \| Extract\<DoWhileStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<EmptyStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<ExportAllDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<ExportDefaultDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<ExportNamedDeclarationWithoutSourceWithMultiple, \{ type: NodeTypes\[number\] \}\> \| Extract\<ExportNamedDeclarationWithoutSourceWithSingle, \{ type: NodeTypes\[number\] \}\> \| Extract\<ExportNamedDeclarationWithSource, \{ type: NodeTypes\[number\] \}\> \| Extract\<ExportSpecifierWithIdentifierLocal, \{ type: NodeTypes\[number\] \}\> \| Extract\<ExportSpecifierWithStringOrLiteralLocal, \{ type: NodeTypes\[number\] \}\> \| Extract\<ExpressionStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<ForInStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<ForOfStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<ForStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<FunctionDeclarationWithName, \{ type: NodeTypes\[number\] \}\> \| Extract\<FunctionDeclarationWithOptionalName, \{ type: NodeTypes\[number\] \}\> \| Extract\<FunctionExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<Identifier, \{ type: NodeTypes\[number\] \}\> \| Extract\<IfStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<ImportAttribute, \{ type: NodeTypes\[number\] \}\> \| Extract\<ImportDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<ImportDefaultSpecifier, \{ type: NodeTypes\[number\] \}\> \| Extract\<ImportExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<ImportNamespaceSpecifier, \{ type: NodeTypes\[number\] \}\> \| Extract\<ImportSpecifier, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXAttribute, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXClosingElement, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXClosingFragment, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXElement, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXEmptyExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXExpressionContainer, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXFragment, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXIdentifier, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXMemberExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXNamespacedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXOpeningElement, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXOpeningFragment, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXSpreadAttribute, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXSpreadChild, \{ type: NodeTypes\[number\] \}\> \| Extract\<JSXText, \{ type: NodeTypes\[number\] \}\> \| Extract\<LabeledStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<BigIntLiteral, \{ type: NodeTypes\[number\] \}\> \| Extract\<BooleanLiteral, \{ type: NodeTypes\[number\] \}\> \| Extract\<NullLiteral, \{ type: NodeTypes\[number\] \}\> \| Extract\<NumberLiteral, \{ type: NodeTypes\[number\] \}\> \| Extract\<RegExpLiteral, \{ type: NodeTypes\[number\] \}\> \| Extract\<StringLiteral, \{ type: NodeTypes\[number\] \}\> \| Extract\<LogicalExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<MemberExpressionComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<MemberExpressionNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<MetaProperty, \{ type: NodeTypes\[number\] \}\> \| Extract\<MethodDefinitionComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<MethodDefinitionConstructor, \{ type: NodeTypes\[number\] \}\> \| Extract\<MethodDefinitionNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<NewExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectPattern, \{ type: NodeTypes\[number\] \}\> \| Extract\<PrivateIdentifier, \{ type: NodeTypes\[number\] \}\> \| Extract\<Program, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectExpressionAccessorComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectExpressionAccessorNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectExpressionMethodComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectExpressionMethodNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectExpressionPropertyComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectExpressionPropertyNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectExpressionPropertyShorthand, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectPatternPropertyComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectPatternPropertyNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<ObjectPatternPropertyShorthand, \{ type: NodeTypes\[number\] \}\> \| Extract\<PropertyDefinitionComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<PropertyDefinitionNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<RestElement, \{ type: NodeTypes\[number\] \}\> \| Extract\<ReturnStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<SequenceExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<SpreadElement, \{ type: NodeTypes\[number\] \}\> \| Extract\<StaticBlock, \{ type: NodeTypes\[number\] \}\> \| Extract\<Super, \{ type: NodeTypes\[number\] \}\> \| Extract\<SwitchCase, \{ type: NodeTypes\[number\] \}\> \| Extract\<SwitchStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<TaggedTemplateExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<TemplateElement, \{ type: NodeTypes\[number\] \}\> \| Extract\<TemplateLiteral, \{ type: NodeTypes\[number\] \}\> \| Extract\<ThisExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<ThrowStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<TryStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAbstractAccessorPropertyComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAbstractAccessorPropertyNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAbstractKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAbstractMethodDefinitionComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAbstractMethodDefinitionConstructor, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAbstractMethodDefinitionNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAbstractPropertyDefinitionComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAbstractPropertyDefinitionNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAnyKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSArrayType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAsExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSAsyncKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSBigIntKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSBooleanKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSCallSignatureDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSClassImplements, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSConditionalType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSConstructorType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSConstructSignatureDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSDeclareFunctionNoDeclare, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSDeclareFunctionWithDeclare, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSDeclareKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSEmptyBodyFunctionExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSEnumBody, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSEnumDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSEnumMember, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSExportAssignment, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSExportKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSExternalModuleReference, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSFunctionType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSImportEqualsNamespaceDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSImportEqualsRequireDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSImportType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSIndexedAccessType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSIndexSignature, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSInferType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSInstantiationExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSInterfaceBody, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSInterfaceDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSInterfaceHeritage, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSIntersectionType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSIntrinsicKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSLiteralType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSMappedType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSMethodSignatureComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSMethodSignatureNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSModuleBlock, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSModuleDeclarationGlobal, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSModuleDeclarationModuleWithIdentifierId, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSModuleDeclarationModuleWithStringIdDeclared, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSModuleDeclarationModuleWithStringIdNotDeclared, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSModuleDeclarationNamespace, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSNamedTupleMember, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSNamespaceExportDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSNeverKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSNonNullExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSNullKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSNumberKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSObjectKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSOptionalType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSParameterProperty, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSPrivateKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSPropertySignatureComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSPropertySignatureNonComputedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSProtectedKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSPublicKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSQualifiedName, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSReadonlyKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSRestType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSSatisfiesExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSStaticKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSStringKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSSymbolKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTemplateLiteralType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSThisType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTupleType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeAliasDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeAnnotation, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeAssertion, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeLiteral, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeOperator, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeParameter, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeParameterDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeParameterInstantiation, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypePredicateNoAsserts, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypePredicateWithAsserts, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeQuery, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSTypeReference, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSUndefinedKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSUnionType, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSUnknownKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<TSVoidKeyword, \{ type: NodeTypes\[number\] \}\> \| Extract\<UnaryExpressionBitwiseNot, \{ type: NodeTypes\[number\] \}\> \| Extract\<UnaryExpressionDelete, \{ type: NodeTypes\[number\] \}\> \| Extract\<UnaryExpressionMinus, \{ type: NodeTypes\[number\] \}\> \| Extract\<UnaryExpressionNot, \{ type: NodeTypes\[number\] \}\> \| Extract\<UnaryExpressionPlus, \{ type: NodeTypes\[number\] \}\> \| Extract\<UnaryExpressionTypeof, \{ type: NodeTypes\[number\] \}\> \| Extract\<UnaryExpressionVoid, \{ type: NodeTypes\[number\] \}\> \| Extract\<UpdateExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<ConstDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<LetOrVarDeclaredDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<LetOrVarNonDeclaredDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<UsingInForOfDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<UsingInNormalContextDeclaration, \{ type: NodeTypes\[number\] \}\> \| Extract\<VariableDeclaratorDefiniteAssignment, \{ type: NodeTypes\[number\] \}\> \| Extract\<VariableDeclaratorMaybeInit, \{ type: NodeTypes\[number\] \}\> \| Extract\<VariableDeclaratorNoInit, \{ type: NodeTypes\[number\] \}\> \| Extract\<UsingInForOfDeclarator, \{ type: NodeTypes\[number\] \}\> \| Extract\<UsingInNormalContextDeclarator, \{ type: NodeTypes\[number\] \}\> \| Extract\<WhileStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<WithStatement, \{ type: NodeTypes\[number\] \}\> \| Extract\<YieldNoStarExpression, \{ type: NodeTypes\[number\] \}\> \| Extract\<YieldStarExpression, \{ type: NodeTypes\[number\] \}\>
