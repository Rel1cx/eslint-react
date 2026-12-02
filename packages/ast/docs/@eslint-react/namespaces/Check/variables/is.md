[@eslint-react/ast](../../../../README.md) / [Check](../README.md) / is

# Variable: is

```ts
const is: <NodeType>(nodeType: NodeType) => (node: Node | null | undefined) => node is
  | Extract<AccessorPropertyComputedName, { type: NodeType }>
  | Extract<AccessorPropertyNonComputedName, { type: NodeType }>
  | Extract<ArrayExpression, { type: NodeType }>
  | Extract<ArrayPattern, { type: NodeType }>
  | Extract<ArrowFunctionExpressionWithBlockBody, { type: NodeType }>
  | Extract<ArrowFunctionExpressionWithExpressionBody, { type: NodeType }>
  | Extract<AssignmentExpression, { type: NodeType }>
  | Extract<AssignmentPattern, { type: NodeType }>
  | Extract<AwaitExpression, { type: NodeType }>
  | Extract<PrivateInExpression, { type: NodeType }>
  | Extract<SymmetricBinaryExpression, { type: NodeType }>
  | Extract<BlockStatement, { type: NodeType }>
  | Extract<BreakStatement, { type: NodeType }>
  | Extract<CallExpression, { type: NodeType }>
  | Extract<CatchClause, { type: NodeType }>
  | Extract<ChainExpression, { type: NodeType }>
  | Extract<ClassBody, { type: NodeType }>
  | Extract<ClassDeclarationWithName, { type: NodeType }>
  | Extract<ClassDeclarationWithOptionalName, { type: NodeType }>
  | Extract<ClassExpression, { type: NodeType }>
  | Extract<ConditionalExpression, { type: NodeType }>
  | Extract<ContinueStatement, { type: NodeType }>
  | Extract<DebuggerStatement, { type: NodeType }>
  | Extract<Decorator, { type: NodeType }>
  | Extract<DoWhileStatement, { type: NodeType }>
  | Extract<EmptyStatement, { type: NodeType }>
  | Extract<ExportAllDeclaration, { type: NodeType }>
  | Extract<ExportDefaultDeclaration, { type: NodeType }>
  | Extract<ExportNamedDeclarationWithoutSourceWithMultiple, { type: NodeType }>
  | Extract<ExportNamedDeclarationWithoutSourceWithSingle, { type: NodeType }>
  | Extract<ExportNamedDeclarationWithSource, { type: NodeType }>
  | Extract<ExportSpecifierWithIdentifierLocal, { type: NodeType }>
  | Extract<ExportSpecifierWithStringOrLiteralLocal, { type: NodeType }>
  | Extract<ExpressionStatement, { type: NodeType }>
  | Extract<ForInStatement, { type: NodeType }>
  | Extract<ForOfStatement, { type: NodeType }>
  | Extract<ForStatement, { type: NodeType }>
  | Extract<FunctionDeclarationWithName, { type: NodeType }>
  | Extract<FunctionDeclarationWithOptionalName, { type: NodeType }>
  | Extract<FunctionExpression, { type: NodeType }>
  | Extract<Identifier, { type: NodeType }>
  | Extract<IfStatement, { type: NodeType }>
  | Extract<ImportAttribute, { type: NodeType }>
  | Extract<ImportDeclaration, { type: NodeType }>
  | Extract<ImportDefaultSpecifier, { type: NodeType }>
  | Extract<ImportExpression, { type: NodeType }>
  | Extract<ImportNamespaceSpecifier, { type: NodeType }>
  | Extract<ImportSpecifier, { type: NodeType }>
  | Extract<JSXAttribute, { type: NodeType }>
  | Extract<JSXClosingElement, { type: NodeType }>
  | Extract<JSXClosingFragment, { type: NodeType }>
  | Extract<JSXElement, { type: NodeType }>
  | Extract<JSXEmptyExpression, { type: NodeType }>
  | Extract<JSXExpressionContainer, { type: NodeType }>
  | Extract<JSXFragment, { type: NodeType }>
  | Extract<JSXIdentifier, { type: NodeType }>
  | Extract<JSXMemberExpression, { type: NodeType }>
  | Extract<JSXNamespacedName, { type: NodeType }>
  | Extract<JSXOpeningElement, { type: NodeType }>
  | Extract<JSXOpeningFragment, { type: NodeType }>
  | Extract<JSXSpreadAttribute, { type: NodeType }>
  | Extract<JSXSpreadChild, { type: NodeType }>
  | Extract<JSXText, { type: NodeType }>
  | Extract<LabeledStatement, { type: NodeType }>
  | Extract<BigIntLiteral, { type: NodeType }>
  | Extract<BooleanLiteral, { type: NodeType }>
  | Extract<NullLiteral, { type: NodeType }>
  | Extract<NumberLiteral, { type: NodeType }>
  | Extract<RegExpLiteral, { type: NodeType }>
  | Extract<StringLiteral, { type: NodeType }>
  | Extract<LogicalExpression, { type: NodeType }>
  | Extract<MemberExpressionComputedName, { type: NodeType }>
  | Extract<MemberExpressionNonComputedName, { type: NodeType }>
  | Extract<MetaProperty, { type: NodeType }>
  | Extract<MethodDefinitionComputedName, { type: NodeType }>
  | Extract<MethodDefinitionConstructor, { type: NodeType }>
  | Extract<MethodDefinitionNonComputedName, { type: NodeType }>
  | Extract<NewExpression, { type: NodeType }>
  | Extract<ObjectExpression, { type: NodeType }>
  | Extract<ObjectPattern, { type: NodeType }>
  | Extract<PrivateIdentifier, { type: NodeType }>
  | Extract<Program, { type: NodeType }>
  | Extract<ObjectExpressionAccessorComputedName, { type: NodeType }>
  | Extract<ObjectExpressionAccessorNonComputedName, { type: NodeType }>
  | Extract<ObjectExpressionMethodComputedName, { type: NodeType }>
  | Extract<ObjectExpressionMethodNonComputedName, { type: NodeType }>
  | Extract<ObjectExpressionPropertyComputedName, { type: NodeType }>
  | Extract<ObjectExpressionPropertyNonComputedName, { type: NodeType }>
  | Extract<ObjectExpressionPropertyShorthand, { type: NodeType }>
  | Extract<ObjectPatternPropertyComputedName, { type: NodeType }>
  | Extract<ObjectPatternPropertyNonComputedName, { type: NodeType }>
  | Extract<ObjectPatternPropertyShorthand, { type: NodeType }>
  | Extract<PropertyDefinitionComputedName, { type: NodeType }>
  | Extract<PropertyDefinitionNonComputedName, { type: NodeType }>
  | Extract<RestElement, { type: NodeType }>
  | Extract<ReturnStatement, { type: NodeType }>
  | Extract<SequenceExpression, { type: NodeType }>
  | Extract<SpreadElement, { type: NodeType }>
  | Extract<StaticBlock, { type: NodeType }>
  | Extract<Super, { type: NodeType }>
  | Extract<SwitchCase, { type: NodeType }>
  | Extract<SwitchStatement, { type: NodeType }>
  | Extract<TaggedTemplateExpression, { type: NodeType }>
  | Extract<TemplateElement, { type: NodeType }>
  | Extract<TemplateLiteral, { type: NodeType }>
  | Extract<ThisExpression, { type: NodeType }>
  | Extract<ThrowStatement, { type: NodeType }>
  | Extract<TryStatement, { type: NodeType }>
  | Extract<TSAbstractAccessorPropertyComputedName, { type: NodeType }>
  | Extract<TSAbstractAccessorPropertyNonComputedName, { type: NodeType }>
  | Extract<TSAbstractKeyword, { type: NodeType }>
  | Extract<TSAbstractMethodDefinitionComputedName, { type: NodeType }>
  | Extract<TSAbstractMethodDefinitionConstructor, { type: NodeType }>
  | Extract<TSAbstractMethodDefinitionNonComputedName, { type: NodeType }>
  | Extract<TSAbstractPropertyDefinitionComputedName, { type: NodeType }>
  | Extract<TSAbstractPropertyDefinitionNonComputedName, { type: NodeType }>
  | Extract<TSAnyKeyword, { type: NodeType }>
  | Extract<TSArrayType, { type: NodeType }>
  | Extract<TSAsExpression, { type: NodeType }>
  | Extract<TSAsyncKeyword, { type: NodeType }>
  | Extract<TSBigIntKeyword, { type: NodeType }>
  | Extract<TSBooleanKeyword, { type: NodeType }>
  | Extract<TSCallSignatureDeclaration, { type: NodeType }>
  | Extract<TSClassImplements, { type: NodeType }>
  | Extract<TSConditionalType, { type: NodeType }>
  | Extract<TSConstructorType, { type: NodeType }>
  | Extract<TSConstructSignatureDeclaration, { type: NodeType }>
  | Extract<TSDeclareFunctionNoDeclare, { type: NodeType }>
  | Extract<TSDeclareFunctionWithDeclare, { type: NodeType }>
  | Extract<TSDeclareKeyword, { type: NodeType }>
  | Extract<TSEmptyBodyFunctionExpression, { type: NodeType }>
  | Extract<TSEnumBody, { type: NodeType }>
  | Extract<TSEnumDeclaration, { type: NodeType }>
  | Extract<TSEnumMember, { type: NodeType }>
  | Extract<TSExportAssignment, { type: NodeType }>
  | Extract<TSExportKeyword, { type: NodeType }>
  | Extract<TSExternalModuleReference, { type: NodeType }>
  | Extract<TSFunctionType, { type: NodeType }>
  | Extract<TSImportEqualsNamespaceDeclaration, { type: NodeType }>
  | Extract<TSImportEqualsRequireDeclaration, { type: NodeType }>
  | Extract<TSImportType, { type: NodeType }>
  | Extract<TSIndexedAccessType, { type: NodeType }>
  | Extract<TSIndexSignature, { type: NodeType }>
  | Extract<TSInferType, { type: NodeType }>
  | Extract<TSInstantiationExpression, { type: NodeType }>
  | Extract<TSInterfaceBody, { type: NodeType }>
  | Extract<TSInterfaceDeclaration, { type: NodeType }>
  | Extract<TSInterfaceHeritage, { type: NodeType }>
  | Extract<TSIntersectionType, { type: NodeType }>
  | Extract<TSIntrinsicKeyword, { type: NodeType }>
  | Extract<TSLiteralType, { type: NodeType }>
  | Extract<TSMappedType, { type: NodeType }>
  | Extract<TSMethodSignatureComputedName, { type: NodeType }>
  | Extract<TSMethodSignatureNonComputedName, { type: NodeType }>
  | Extract<TSModuleBlock, { type: NodeType }>
  | Extract<TSModuleDeclarationGlobal, { type: NodeType }>
  | Extract<TSModuleDeclarationModuleWithIdentifierId, { type: NodeType }>
  | Extract<TSModuleDeclarationModuleWithStringIdDeclared, { type: NodeType }>
  | Extract<TSModuleDeclarationModuleWithStringIdNotDeclared, { type: NodeType }>
  | Extract<TSModuleDeclarationNamespace, { type: NodeType }>
  | Extract<TSNamedTupleMember, { type: NodeType }>
  | Extract<TSNamespaceExportDeclaration, { type: NodeType }>
  | Extract<TSNeverKeyword, { type: NodeType }>
  | Extract<TSNonNullExpression, { type: NodeType }>
  | Extract<TSNullKeyword, { type: NodeType }>
  | Extract<TSNumberKeyword, { type: NodeType }>
  | Extract<TSObjectKeyword, { type: NodeType }>
  | Extract<TSOptionalType, { type: NodeType }>
  | Extract<TSParameterProperty, { type: NodeType }>
  | Extract<TSPrivateKeyword, { type: NodeType }>
  | Extract<TSPropertySignatureComputedName, { type: NodeType }>
  | Extract<TSPropertySignatureNonComputedName, { type: NodeType }>
  | Extract<TSProtectedKeyword, { type: NodeType }>
  | Extract<TSPublicKeyword, { type: NodeType }>
  | Extract<TSQualifiedName, { type: NodeType }>
  | Extract<TSReadonlyKeyword, { type: NodeType }>
  | Extract<TSRestType, { type: NodeType }>
  | Extract<TSSatisfiesExpression, { type: NodeType }>
  | Extract<TSStaticKeyword, { type: NodeType }>
  | Extract<TSStringKeyword, { type: NodeType }>
  | Extract<TSSymbolKeyword, { type: NodeType }>
  | Extract<TSTemplateLiteralType, { type: NodeType }>
  | Extract<TSThisType, { type: NodeType }>
  | Extract<TSTupleType, { type: NodeType }>
  | Extract<TSTypeAliasDeclaration, { type: NodeType }>
  | Extract<TSTypeAnnotation, { type: NodeType }>
  | Extract<TSTypeAssertion, { type: NodeType }>
  | Extract<TSTypeLiteral, { type: NodeType }>
  | Extract<TSTypeOperator, { type: NodeType }>
  | Extract<TSTypeParameter, { type: NodeType }>
  | Extract<TSTypeParameterDeclaration, { type: NodeType }>
  | Extract<TSTypeParameterInstantiation, { type: NodeType }>
  | Extract<TSTypePredicateNoAsserts, { type: NodeType }>
  | Extract<TSTypePredicateWithAsserts, { type: NodeType }>
  | Extract<TSTypeQuery, { type: NodeType }>
  | Extract<TSTypeReference, { type: NodeType }>
  | Extract<TSUndefinedKeyword, { type: NodeType }>
  | Extract<TSUnionType, { type: NodeType }>
  | Extract<TSUnknownKeyword, { type: NodeType }>
  | Extract<TSVoidKeyword, { type: NodeType }>
  | Extract<UnaryExpressionBitwiseNot, { type: NodeType }>
  | Extract<UnaryExpressionDelete, { type: NodeType }>
  | Extract<UnaryExpressionMinus, { type: NodeType }>
  | Extract<UnaryExpressionNot, { type: NodeType }>
  | Extract<UnaryExpressionPlus, { type: NodeType }>
  | Extract<UnaryExpressionTypeof, { type: NodeType }>
  | Extract<UnaryExpressionVoid, { type: NodeType }>
  | Extract<UpdateExpression, { type: NodeType }>
  | Extract<ConstDeclaration, { type: NodeType }>
  | Extract<LetOrVarDeclaredDeclaration, { type: NodeType }>
  | Extract<LetOrVarNonDeclaredDeclaration, { type: NodeType }>
  | Extract<UsingInForOfDeclaration, { type: NodeType }>
  | Extract<UsingInNormalContextDeclaration, { type: NodeType }>
  | Extract<VariableDeclaratorDefiniteAssignment, { type: NodeType }>
  | Extract<VariableDeclaratorMaybeInit, { type: NodeType }>
  | Extract<VariableDeclaratorNoInit, { type: NodeType }>
  | Extract<UsingInForOfDeclarator, { type: NodeType }>
  | Extract<UsingInNormalContextDeclarator, { type: NodeType }>
  | Extract<WhileStatement, { type: NodeType }>
  | Extract<WithStatement, { type: NodeType }>
  | Extract<YieldNoStarExpression, { type: NodeType }>
  | Extract<YieldStarExpression, { type: NodeType }> = ASTUtils.isNodeOfType;
```

Check if a node is of the given type.

## Type Parameters

| Type Parameter                                                                   |
| -------------------------------------------------------------------------------- |
| <a id="type-parameter-__typenodetype"></a> `NodeType` _extends_ `AST_NODE_TYPES` |

## Parameters

| Parameter  | Type       |
| ---------- | ---------- |
| `nodeType` | `NodeType` |

## Returns

(`node`: `Node` \| `null` \| `undefined`) => node is Extract\<AccessorPropertyComputedName, \{ type: NodeType \}\> \| Extract\<AccessorPropertyNonComputedName, \{ type: NodeType \}\> \| Extract\<ArrayExpression, \{ type: NodeType \}\> \| Extract\<ArrayPattern, \{ type: NodeType \}\> \| Extract\<ArrowFunctionExpressionWithBlockBody, \{ type: NodeType \}\> \| Extract\<ArrowFunctionExpressionWithExpressionBody, \{ type: NodeType \}\> \| Extract\<AssignmentExpression, \{ type: NodeType \}\> \| Extract\<AssignmentPattern, \{ type: NodeType \}\> \| Extract\<AwaitExpression, \{ type: NodeType \}\> \| Extract\<PrivateInExpression, \{ type: NodeType \}\> \| Extract\<SymmetricBinaryExpression, \{ type: NodeType \}\> \| Extract\<BlockStatement, \{ type: NodeType \}\> \| Extract\<BreakStatement, \{ type: NodeType \}\> \| Extract\<CallExpression, \{ type: NodeType \}\> \| Extract\<CatchClause, \{ type: NodeType \}\> \| Extract\<ChainExpression, \{ type: NodeType \}\> \| Extract\<ClassBody, \{ type: NodeType \}\> \| Extract\<ClassDeclarationWithName, \{ type: NodeType \}\> \| Extract\<ClassDeclarationWithOptionalName, \{ type: NodeType \}\> \| Extract\<ClassExpression, \{ type: NodeType \}\> \| Extract\<ConditionalExpression, \{ type: NodeType \}\> \| Extract\<ContinueStatement, \{ type: NodeType \}\> \| Extract\<DebuggerStatement, \{ type: NodeType \}\> \| Extract\<Decorator, \{ type: NodeType \}\> \| Extract\<DoWhileStatement, \{ type: NodeType \}\> \| Extract\<EmptyStatement, \{ type: NodeType \}\> \| Extract\<ExportAllDeclaration, \{ type: NodeType \}\> \| Extract\<ExportDefaultDeclaration, \{ type: NodeType \}\> \| Extract\<ExportNamedDeclarationWithoutSourceWithMultiple, \{ type: NodeType \}\> \| Extract\<ExportNamedDeclarationWithoutSourceWithSingle, \{ type: NodeType \}\> \| Extract\<ExportNamedDeclarationWithSource, \{ type: NodeType \}\> \| Extract\<ExportSpecifierWithIdentifierLocal, \{ type: NodeType \}\> \| Extract\<ExportSpecifierWithStringOrLiteralLocal, \{ type: NodeType \}\> \| Extract\<ExpressionStatement, \{ type: NodeType \}\> \| Extract\<ForInStatement, \{ type: NodeType \}\> \| Extract\<ForOfStatement, \{ type: NodeType \}\> \| Extract\<ForStatement, \{ type: NodeType \}\> \| Extract\<FunctionDeclarationWithName, \{ type: NodeType \}\> \| Extract\<FunctionDeclarationWithOptionalName, \{ type: NodeType \}\> \| Extract\<FunctionExpression, \{ type: NodeType \}\> \| Extract\<Identifier, \{ type: NodeType \}\> \| Extract\<IfStatement, \{ type: NodeType \}\> \| Extract\<ImportAttribute, \{ type: NodeType \}\> \| Extract\<ImportDeclaration, \{ type: NodeType \}\> \| Extract\<ImportDefaultSpecifier, \{ type: NodeType \}\> \| Extract\<ImportExpression, \{ type: NodeType \}\> \| Extract\<ImportNamespaceSpecifier, \{ type: NodeType \}\> \| Extract\<ImportSpecifier, \{ type: NodeType \}\> \| Extract\<JSXAttribute, \{ type: NodeType \}\> \| Extract\<JSXClosingElement, \{ type: NodeType \}\> \| Extract\<JSXClosingFragment, \{ type: NodeType \}\> \| Extract\<JSXElement, \{ type: NodeType \}\> \| Extract\<JSXEmptyExpression, \{ type: NodeType \}\> \| Extract\<JSXExpressionContainer, \{ type: NodeType \}\> \| Extract\<JSXFragment, \{ type: NodeType \}\> \| Extract\<JSXIdentifier, \{ type: NodeType \}\> \| Extract\<JSXMemberExpression, \{ type: NodeType \}\> \| Extract\<JSXNamespacedName, \{ type: NodeType \}\> \| Extract\<JSXOpeningElement, \{ type: NodeType \}\> \| Extract\<JSXOpeningFragment, \{ type: NodeType \}\> \| Extract\<JSXSpreadAttribute, \{ type: NodeType \}\> \| Extract\<JSXSpreadChild, \{ type: NodeType \}\> \| Extract\<JSXText, \{ type: NodeType \}\> \| Extract\<LabeledStatement, \{ type: NodeType \}\> \| Extract\<BigIntLiteral, \{ type: NodeType \}\> \| Extract\<BooleanLiteral, \{ type: NodeType \}\> \| Extract\<NullLiteral, \{ type: NodeType \}\> \| Extract\<NumberLiteral, \{ type: NodeType \}\> \| Extract\<RegExpLiteral, \{ type: NodeType \}\> \| Extract\<StringLiteral, \{ type: NodeType \}\> \| Extract\<LogicalExpression, \{ type: NodeType \}\> \| Extract\<MemberExpressionComputedName, \{ type: NodeType \}\> \| Extract\<MemberExpressionNonComputedName, \{ type: NodeType \}\> \| Extract\<MetaProperty, \{ type: NodeType \}\> \| Extract\<MethodDefinitionComputedName, \{ type: NodeType \}\> \| Extract\<MethodDefinitionConstructor, \{ type: NodeType \}\> \| Extract\<MethodDefinitionNonComputedName, \{ type: NodeType \}\> \| Extract\<NewExpression, \{ type: NodeType \}\> \| Extract\<ObjectExpression, \{ type: NodeType \}\> \| Extract\<ObjectPattern, \{ type: NodeType \}\> \| Extract\<PrivateIdentifier, \{ type: NodeType \}\> \| Extract\<Program, \{ type: NodeType \}\> \| Extract\<ObjectExpressionAccessorComputedName, \{ type: NodeType \}\> \| Extract\<ObjectExpressionAccessorNonComputedName, \{ type: NodeType \}\> \| Extract\<ObjectExpressionMethodComputedName, \{ type: NodeType \}\> \| Extract\<ObjectExpressionMethodNonComputedName, \{ type: NodeType \}\> \| Extract\<ObjectExpressionPropertyComputedName, \{ type: NodeType \}\> \| Extract\<ObjectExpressionPropertyNonComputedName, \{ type: NodeType \}\> \| Extract\<ObjectExpressionPropertyShorthand, \{ type: NodeType \}\> \| Extract\<ObjectPatternPropertyComputedName, \{ type: NodeType \}\> \| Extract\<ObjectPatternPropertyNonComputedName, \{ type: NodeType \}\> \| Extract\<ObjectPatternPropertyShorthand, \{ type: NodeType \}\> \| Extract\<PropertyDefinitionComputedName, \{ type: NodeType \}\> \| Extract\<PropertyDefinitionNonComputedName, \{ type: NodeType \}\> \| Extract\<RestElement, \{ type: NodeType \}\> \| Extract\<ReturnStatement, \{ type: NodeType \}\> \| Extract\<SequenceExpression, \{ type: NodeType \}\> \| Extract\<SpreadElement, \{ type: NodeType \}\> \| Extract\<StaticBlock, \{ type: NodeType \}\> \| Extract\<Super, \{ type: NodeType \}\> \| Extract\<SwitchCase, \{ type: NodeType \}\> \| Extract\<SwitchStatement, \{ type: NodeType \}\> \| Extract\<TaggedTemplateExpression, \{ type: NodeType \}\> \| Extract\<TemplateElement, \{ type: NodeType \}\> \| Extract\<TemplateLiteral, \{ type: NodeType \}\> \| Extract\<ThisExpression, \{ type: NodeType \}\> \| Extract\<ThrowStatement, \{ type: NodeType \}\> \| Extract\<TryStatement, \{ type: NodeType \}\> \| Extract\<TSAbstractAccessorPropertyComputedName, \{ type: NodeType \}\> \| Extract\<TSAbstractAccessorPropertyNonComputedName, \{ type: NodeType \}\> \| Extract\<TSAbstractKeyword, \{ type: NodeType \}\> \| Extract\<TSAbstractMethodDefinitionComputedName, \{ type: NodeType \}\> \| Extract\<TSAbstractMethodDefinitionConstructor, \{ type: NodeType \}\> \| Extract\<TSAbstractMethodDefinitionNonComputedName, \{ type: NodeType \}\> \| Extract\<TSAbstractPropertyDefinitionComputedName, \{ type: NodeType \}\> \| Extract\<TSAbstractPropertyDefinitionNonComputedName, \{ type: NodeType \}\> \| Extract\<TSAnyKeyword, \{ type: NodeType \}\> \| Extract\<TSArrayType, \{ type: NodeType \}\> \| Extract\<TSAsExpression, \{ type: NodeType \}\> \| Extract\<TSAsyncKeyword, \{ type: NodeType \}\> \| Extract\<TSBigIntKeyword, \{ type: NodeType \}\> \| Extract\<TSBooleanKeyword, \{ type: NodeType \}\> \| Extract\<TSCallSignatureDeclaration, \{ type: NodeType \}\> \| Extract\<TSClassImplements, \{ type: NodeType \}\> \| Extract\<TSConditionalType, \{ type: NodeType \}\> \| Extract\<TSConstructorType, \{ type: NodeType \}\> \| Extract\<TSConstructSignatureDeclaration, \{ type: NodeType \}\> \| Extract\<TSDeclareFunctionNoDeclare, \{ type: NodeType \}\> \| Extract\<TSDeclareFunctionWithDeclare, \{ type: NodeType \}\> \| Extract\<TSDeclareKeyword, \{ type: NodeType \}\> \| Extract\<TSEmptyBodyFunctionExpression, \{ type: NodeType \}\> \| Extract\<TSEnumBody, \{ type: NodeType \}\> \| Extract\<TSEnumDeclaration, \{ type: NodeType \}\> \| Extract\<TSEnumMember, \{ type: NodeType \}\> \| Extract\<TSExportAssignment, \{ type: NodeType \}\> \| Extract\<TSExportKeyword, \{ type: NodeType \}\> \| Extract\<TSExternalModuleReference, \{ type: NodeType \}\> \| Extract\<TSFunctionType, \{ type: NodeType \}\> \| Extract\<TSImportEqualsNamespaceDeclaration, \{ type: NodeType \}\> \| Extract\<TSImportEqualsRequireDeclaration, \{ type: NodeType \}\> \| Extract\<TSImportType, \{ type: NodeType \}\> \| Extract\<TSIndexedAccessType, \{ type: NodeType \}\> \| Extract\<TSIndexSignature, \{ type: NodeType \}\> \| Extract\<TSInferType, \{ type: NodeType \}\> \| Extract\<TSInstantiationExpression, \{ type: NodeType \}\> \| Extract\<TSInterfaceBody, \{ type: NodeType \}\> \| Extract\<TSInterfaceDeclaration, \{ type: NodeType \}\> \| Extract\<TSInterfaceHeritage, \{ type: NodeType \}\> \| Extract\<TSIntersectionType, \{ type: NodeType \}\> \| Extract\<TSIntrinsicKeyword, \{ type: NodeType \}\> \| Extract\<TSLiteralType, \{ type: NodeType \}\> \| Extract\<TSMappedType, \{ type: NodeType \}\> \| Extract\<TSMethodSignatureComputedName, \{ type: NodeType \}\> \| Extract\<TSMethodSignatureNonComputedName, \{ type: NodeType \}\> \| Extract\<TSModuleBlock, \{ type: NodeType \}\> \| Extract\<TSModuleDeclarationGlobal, \{ type: NodeType \}\> \| Extract\<TSModuleDeclarationModuleWithIdentifierId, \{ type: NodeType \}\> \| Extract\<TSModuleDeclarationModuleWithStringIdDeclared, \{ type: NodeType \}\> \| Extract\<TSModuleDeclarationModuleWithStringIdNotDeclared, \{ type: NodeType \}\> \| Extract\<TSModuleDeclarationNamespace, \{ type: NodeType \}\> \| Extract\<TSNamedTupleMember, \{ type: NodeType \}\> \| Extract\<TSNamespaceExportDeclaration, \{ type: NodeType \}\> \| Extract\<TSNeverKeyword, \{ type: NodeType \}\> \| Extract\<TSNonNullExpression, \{ type: NodeType \}\> \| Extract\<TSNullKeyword, \{ type: NodeType \}\> \| Extract\<TSNumberKeyword, \{ type: NodeType \}\> \| Extract\<TSObjectKeyword, \{ type: NodeType \}\> \| Extract\<TSOptionalType, \{ type: NodeType \}\> \| Extract\<TSParameterProperty, \{ type: NodeType \}\> \| Extract\<TSPrivateKeyword, \{ type: NodeType \}\> \| Extract\<TSPropertySignatureComputedName, \{ type: NodeType \}\> \| Extract\<TSPropertySignatureNonComputedName, \{ type: NodeType \}\> \| Extract\<TSProtectedKeyword, \{ type: NodeType \}\> \| Extract\<TSPublicKeyword, \{ type: NodeType \}\> \| Extract\<TSQualifiedName, \{ type: NodeType \}\> \| Extract\<TSReadonlyKeyword, \{ type: NodeType \}\> \| Extract\<TSRestType, \{ type: NodeType \}\> \| Extract\<TSSatisfiesExpression, \{ type: NodeType \}\> \| Extract\<TSStaticKeyword, \{ type: NodeType \}\> \| Extract\<TSStringKeyword, \{ type: NodeType \}\> \| Extract\<TSSymbolKeyword, \{ type: NodeType \}\> \| Extract\<TSTemplateLiteralType, \{ type: NodeType \}\> \| Extract\<TSThisType, \{ type: NodeType \}\> \| Extract\<TSTupleType, \{ type: NodeType \}\> \| Extract\<TSTypeAliasDeclaration, \{ type: NodeType \}\> \| Extract\<TSTypeAnnotation, \{ type: NodeType \}\> \| Extract\<TSTypeAssertion, \{ type: NodeType \}\> \| Extract\<TSTypeLiteral, \{ type: NodeType \}\> \| Extract\<TSTypeOperator, \{ type: NodeType \}\> \| Extract\<TSTypeParameter, \{ type: NodeType \}\> \| Extract\<TSTypeParameterDeclaration, \{ type: NodeType \}\> \| Extract\<TSTypeParameterInstantiation, \{ type: NodeType \}\> \| Extract\<TSTypePredicateNoAsserts, \{ type: NodeType \}\> \| Extract\<TSTypePredicateWithAsserts, \{ type: NodeType \}\> \| Extract\<TSTypeQuery, \{ type: NodeType \}\> \| Extract\<TSTypeReference, \{ type: NodeType \}\> \| Extract\<TSUndefinedKeyword, \{ type: NodeType \}\> \| Extract\<TSUnionType, \{ type: NodeType \}\> \| Extract\<TSUnknownKeyword, \{ type: NodeType \}\> \| Extract\<TSVoidKeyword, \{ type: NodeType \}\> \| Extract\<UnaryExpressionBitwiseNot, \{ type: NodeType \}\> \| Extract\<UnaryExpressionDelete, \{ type: NodeType \}\> \| Extract\<UnaryExpressionMinus, \{ type: NodeType \}\> \| Extract\<UnaryExpressionNot, \{ type: NodeType \}\> \| Extract\<UnaryExpressionPlus, \{ type: NodeType \}\> \| Extract\<UnaryExpressionTypeof, \{ type: NodeType \}\> \| Extract\<UnaryExpressionVoid, \{ type: NodeType \}\> \| Extract\<UpdateExpression, \{ type: NodeType \}\> \| Extract\<ConstDeclaration, \{ type: NodeType \}\> \| Extract\<LetOrVarDeclaredDeclaration, \{ type: NodeType \}\> \| Extract\<LetOrVarNonDeclaredDeclaration, \{ type: NodeType \}\> \| Extract\<UsingInForOfDeclaration, \{ type: NodeType \}\> \| Extract\<UsingInNormalContextDeclaration, \{ type: NodeType \}\> \| Extract\<VariableDeclaratorDefiniteAssignment, \{ type: NodeType \}\> \| Extract\<VariableDeclaratorMaybeInit, \{ type: NodeType \}\> \| Extract\<VariableDeclaratorNoInit, \{ type: NodeType \}\> \| Extract\<UsingInForOfDeclarator, \{ type: NodeType \}\> \| Extract\<UsingInNormalContextDeclarator, \{ type: NodeType \}\> \| Extract\<WhileStatement, \{ type: NodeType \}\> \| Extract\<WithStatement, \{ type: NodeType \}\> \| Extract\<YieldNoStarExpression, \{ type: NodeType \}\> \| Extract\<YieldStarExpression, \{ type: NodeType \}\>
