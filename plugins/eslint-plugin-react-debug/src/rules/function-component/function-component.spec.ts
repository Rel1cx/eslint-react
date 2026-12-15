import tsx from "dedent";

import { ruleTester } from "@local/testkit";
import rule, { RULE_NAME } from "./function-component";

ruleTester.run(RULE_NAME, rule, {
  invalid: [
    {
      code: tsx`
        const ExpressionBody = () => <div />;
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ExpressionBody",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function App({ foo }) {
            return <div>foo</div>
        }

        App.displayName = "TestDisplayName"
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: `"TestDisplayName"`,
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        interface Props {
          foo: string;
        }
        const App = (props: Props) => <div>foo</div>
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        function ComponentWithHooks() {
          const [state, setState] = useState(0);

          return <div></div>;
        }
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "ComponentWithHooks",
            displayName: "none",
            forwardRef: false,
            hookCalls: 1,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        function ComponentWithMultipleHooks() {
          const [state] = useState(0);
          useEffect(() => {});
          useCallback(() => {}, []);
          return <div>{state}</div>;
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ComponentWithMultipleHooks",
              displayName: "none",
              forwardRef: false,
              hookCalls: 3,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function Component() {
          const shadowX = useSpring(0);
          const shadowY = useMotionValue(0);
          const shadow = useMotionTemplate\`drop-shadow(\${shadowX}px \${shadowY}px 20px rgba(0,0,0,0.3))\`;

          return <motion.div style={{ filter: shadow }} />;
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "Component",
              displayName: "none",
              forwardRef: false,
              hookCalls: 3,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function App() {
            useEffect(() => {});
        }
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 1,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        function App() {
            "use memo";
        }
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        function App() {
            "use no memo";
        }
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        const App = () => React.createElement('div', null, 'foo')
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        function App() {
          return createElement("div", null, <div></div>);
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "App",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: "const NullComponent = () => null;",
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "NullComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: "const ConditionalComponent = () => condition ? <div /> : null;",
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ConditionalComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: "const ArrayComponent = () => [<div key='item' />, null];",
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ArrayComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        const App = React.memo(() => <div>foo</div>)
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        const App = React.memo(function App() {
            return <div>foo</div>
        })

        App.displayName = \`\${"TestDisplayName"}\`
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: '`${"TestDisplayName"}`',
            forwardRef: false,
            hookCalls: 0,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        const App = React.memo(function App() {
            const [state, setState] = useState(0);

            return <div>foo</div>
        })

        const displayName = "TestDisplayName"
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 1,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        const App = React.forwardRef(() => <div>foo</div>)
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: true,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        const ForwardRefComponent = React.forwardRef(() => <div></div>)
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "ForwardRefComponent",
            displayName: "none",
            forwardRef: true,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        import { memo } from "react";

        const MemoComponent = memo(() => <div></div>)
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "MemoComponent",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        import { memo } from "react";

        const MemoComponent = memo(function Component() {
          if (1 > 0) return;
          return <div></div>;
        })
      `,
      errors: [{
        data: {
          json: JSON.stringify({ name: "Component", displayName: "none", forwardRef: false, hookCalls: 0, memo: true }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        import { memo, forwardRef } from "react";

        const MemoForwardRefComponent = memo(forwardRef(() => <div></div>))
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "MemoForwardRefComponent",
            displayName: "none",
            forwardRef: true,
            hookCalls: 0,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        const MemoForwardRefComponent = React.memo(React.forwardRef(() => <div></div>))
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "MemoForwardRefComponent",
            displayName: "none",
            forwardRef: true,
            hookCalls: 0,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        const Component = type === 'button'
          ? () => <button>Click</button>
          : () => <div>Text</div>;
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "Component",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "Component",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        const Components = {
          Nav() {
            return <div />;
          },
          SidePanel: () => <div />,
        };
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "Nav",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "SidePanel",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        const App = () => <div />;
        App.displayName = labels.current;
        App["displayName"] = "TestDisplayName";
        Other.displayName = "ignored";
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "App",
              displayName: `"TestDisplayName"`,
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          function UnstableNestedFunctionComponent() {
            return <div />;
          }

          return (
            <div>
              <UnstableNestedFunctionComponent />
            </div>
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedFunctionComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          function UnstableNestedFunctionComponent() {
            return React.createElement("div", null);
          }

          return React.createElement(
            "div",
            null,
            React.createElement(UnstableNestedFunctionComponent, null)
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedFunctionComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          const UnstableNestedVariableComponent = () => {
            return <div />;
          }

          return (
            <div>
              <UnstableNestedVariableComponent />
            </div>
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedVariableComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          const UnstableNestedVariableComponent = () => {
            return React.createElement("div", null);
          }

          return React.createElement(
            "div",
            null,
            React.createElement(UnstableNestedVariableComponent, null)
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedVariableComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        const ParentComponent = () => {
          function UnstableNestedFunctionComponent() {
            return <div />;
          }

          return (
            <div>
              <UnstableNestedFunctionComponent />
            </div>
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedFunctionComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        const ParentComponent = () => {
          function UnstableNestedFunctionComponent() {
            return React.createElement("div", null);
          }

          return React.createElement(
            "div",
            null,
            React.createElement(UnstableNestedFunctionComponent, null)
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedFunctionComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        const ParentComponent = () => {
          const UnstableNestedVariableComponent = () => {
            return <div />;
          }

          return (
            <div>
              <UnstableNestedVariableComponent />
            </div>
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedVariableComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        const ParentComponent = () => {
          const UnstableNestedVariableComponent = () => {
            return React.createElement("div", null);
          }

          return React.createElement(
            "div",
            null,
            React.createElement(UnstableNestedVariableComponent, null)
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedVariableComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        export default () => {
          function UnstableNestedFunctionComponent() {
            return <div />;
          }

          return (
            <div>
              <UnstableNestedFunctionComponent />
            </div>
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "anonymous",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedFunctionComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        export default () => {
          function UnstableNestedFunctionComponent() {
            return React.createElement("div", null);
          }

          return React.createElement(
            "div",
            null,
            React.createElement(UnstableNestedFunctionComponent, null)
          );
        };
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "anonymous",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedFunctionComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          React.useState();

          function ChildComponent() {
            useEffect(() => {});
            return <div />;
          }

          return <ChildComponent />;
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 1,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "ChildComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 1,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          class UnstableNestedClassComponent extends React.Component {
            render() {
              return <div />;
            }
          };

          return (
            <div>
              <UnstableNestedClassComponent />
            </div>
          );
        }
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "ParentComponent",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        function ParentComponent() {
          class UnstableNestedClassComponent extends React.Component {
            render() {
              return React.createElement("div", null);
            }
          }

          return React.createElement(
            "div",
            null,
            React.createElement(UnstableNestedClassComponent, null)
          );
        }
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "ParentComponent",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        class ParentComponent extends React.Component {
          render() {
            function UnstableNestedFunctionComponent() {
              return <div />;
            }

            return (
              <div>
                <UnstableNestedFunctionComponent />
              </div>
            );
          }
        }
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "UnstableNestedFunctionComponent",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        class ParentComponent extends React.Component {
          render() {
            function UnstableNestedClassComponent() {
              return React.createElement("div", null);
            }

            return React.createElement(
              "div",
              null,
              React.createElement(UnstableNestedClassComponent, null)
            );
          }
        }
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "UnstableNestedClassComponent",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        class ParentComponent extends React.Component {
          render() {
            const UnstableNestedVariableComponent = () => {
              return <div />;
            }

            return (
              <div>
                <UnstableNestedVariableComponent />
              </div>
            );
          }
        }
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "UnstableNestedVariableComponent",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        class ParentComponent extends React.Component {
          render() {
            const UnstableNestedClassComponent = () => {
              return React.createElement("div", null);
            }

            return React.createElement(
              "div",
              null,
              React.createElement(UnstableNestedClassComponent, null)
            );
          }
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedClassComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        class ParentComponent extends React.Component {
          render() {
            const List = () => {
              return <ul>item</ul>;
            };

            return <List {...this.props} />;
          }
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "List",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        class ParentComponent extends React.Component {
          render() {
            const List = (props) => {
              const items = props.items
                .map((item) => (
                  <li key={item.key}>
                    <span>{item.name}</span>
                  </li>
                ));

              return <ul>{items}</ul>;
            };

            return <List {...this.props} />;
          }
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "List",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          function getComponent() {
            function NestedUnstableFunctionComponent() {
              return <div />;
            };

            return <NestedUnstableFunctionComponent />;
          }

          return (
            <div>
              {getComponent()}
            </div>
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "NestedUnstableFunctionComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          function getComponent() {
            function NestedUnstableFunctionComponent() {
              return React.createElement("div", null);
            }

            return React.createElement(NestedUnstableFunctionComponent, null);
          }

          return React.createElement("div", null, getComponent());
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "NestedUnstableFunctionComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ComponentWithProps(props) {
          return <div />;
        }

        function ParentComponent() {
          return (
            <ComponentWithProps
              footer={
                function SomeFooter() {
                  return <div />;
                }
              } />
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ComponentWithProps",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ComponentWithProps(props) {
          return React.createElement("div", null);
        }

        function ParentComponent() {
          return React.createElement(ComponentWithProps, {
            footer: function SomeFooter() {
              return React.createElement("div", null);
            }
          });
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ComponentWithProps",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "SomeFooter",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ComponentWithProps(props) {
          return <div />;
        }

        function ParentComponent() {
            return (
              <ComponentWithProps footer={() => <div />} />
            );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ComponentWithProps",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ComponentWithProps(props) {
          return React.createElement("div", null);
        }

        function ParentComponent() {
          return React.createElement(ComponentWithProps, {
            footer: () => React.createElement("div", null)
          });
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ComponentWithProps",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function RenderPropComponent(props) {
          return props.render({});
        }

        function ParentComponent() {
          return React.createElement(
            RenderPropComponent,
            null,
            () => {
              function UnstableNestedComponent() {
                return React.createElement("div", null);
              }

              return React.createElement(
                "div",
                null,
                React.createElement(UnstableNestedComponent, null)
              );
            }
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ComponentForProps(props) {
          return <div />;
        }

        function ParentComponent() {
          return (
            <ComponentForProps notPrefixedWithRender={() => <div />} />
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ComponentForProps",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ComponentForProps(props) {
          return React.createElement("div", null);
        }

        function ParentComponent() {
          return React.createElement(ComponentForProps, {
            notPrefixedWithRender: () => React.createElement("div", null)
          });
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ComponentForProps",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          return (
            <ComponentForProps someMap={{ Header: () => <div /> }} />
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "Header",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          return (
            <SomeComponent>
              {
                thing.match({
                  loading: () => <div />,
                  success: () => <div />,
                  failure: () => <div />,
                })
              }
            </SomeComponent>
          )
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          const thingElement = thing.match({
            loading: () => <div />,
            success: () => <div />,
            failure: () => <div />,
          });
          return (
            <SomeComponent>
              {thingElement}
            </SomeComponent>
          )
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          const rows = [
            {
              name: 'A',
              notPrefixedWithRender: (props) => <Row {...props} />
            },
          ];

          return <Table rows={rows} />;
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          const UnstableNestedComponent = React.memo(() => {
            return <div />;
          });

          return (
            <div>
              <UnstableNestedComponent />
            </div>
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: true,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          const UnstableNestedComponent = React.memo(
            () => React.createElement("div", null),
          );

          return React.createElement(
            "div",
            null,
            React.createElement(UnstableNestedComponent, null)
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: true,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          const UnstableNestedComponent = React.memo(
            function () {
              return <div />;
            }
          );

          return (
            <div>
              <UnstableNestedComponent />
            </div>
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: true,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        function ParentComponent() {
          const UnstableNestedComponent = React.memo(
            function () {
              return React.createElement("div", null);
            }
          );

          return React.createElement(
            "div",
            null,
            React.createElement(UnstableNestedComponent, null)
          );
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "ParentComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "UnstableNestedComponent",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: true,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        class Widget {
          Header = () => <div />;
          render() {
            return <this.Header />;
          }
        }
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "Header",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    {
      code: tsx`
        const MyComponent1 = (() => null)!;
        const MyComponent2 = (() => null)!!;
        const MyComponent3 = (() => null)!!! as A;
        const MyComponent4 = (() => null)!!! satisfies A;
        const MyComponent5 = (() => null)!!! as A satisfies B;
      `,
      errors: [
        {
          data: {
            json: JSON.stringify({
              name: "MyComponent1",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "MyComponent2",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "MyComponent3",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "MyComponent4",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
        {
          data: {
            json: JSON.stringify({
              name: "MyComponent5",
              displayName: "none",
              forwardRef: false,
              hookCalls: 0,
              memo: false,
            }),
          },
          messageId: "default",
        },
      ],
    },
    // --------------------------------------------------------------------------
    // Tests for type expression parent traversal
    // (`while (Check.isTypeExpression(parent)) parent = parent.parent;` in
    // isFunctionComponentDefinition, packages/core/src/function-component.ts)
    // Ensures that TSAsExpression, TSSatisfiesExpression, TSNonNullExpression,
    // TSTypeAssertion, and TSInstantiationExpression are traversed through
    // so that contextual exclusion hints in step 4 still apply correctly.
    // --------------------------------------------------------------------------
    {
      // Function component assigned via `as` type assertion
      code: tsx`
        const App = (() => {
          return <div />;
        }) as React.FC;
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // Function component assigned via `satisfies`
      code: tsx`
        const App = (() => {
          return <div />;
        }) satisfies React.FC;
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // Function component assigned via `as ... satisfies ...` chained
      code: tsx`
        const App = (() => {
          return <div />;
        }) as React.FC satisfies React.FC;
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // Function component with TSNonNullExpression then `as`
      code: tsx`
        const App = (() => {
          return <div />;
        })! as React.FC;
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // Function component inside React.memo wrapped in `as`
      code: tsx`
        const App = React.memo((() => {
          return <div />;
        }) as React.FC);
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // Function component inside React.memo wrapped in `satisfies`
      code: tsx`
        const App = React.memo((() => {
          return <div />;
        }) satisfies React.FC);
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // Function component inside React.memo wrapped in TSNonNullExpression + `as` + `satisfies`
      code: tsx`
        const App = React.memo((() => {
          return <div />;
        })! as React.FC satisfies React.FC);
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // Function component inside React.forwardRef wrapped in `as`
      code: tsx`
        const App = React.forwardRef((() => {
          return <div />;
        }) as React.FC);
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: true,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // Optional-chained createElement calls are JSX-like return values.
      code: tsx`
        const App = () => React?.createElement("div", null);
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "App",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // A forwardRef call in memo's propsAreEqual slot is not the wrapped component;
      // its render function must not inherit the `Component` binding or the
      // memo/forwardRef flags from the outer call.
      code: tsx`
        const Component = memo(ComponentImpl, forwardRef((props, ref) => <div />));
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "anonymous",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
    {
      // A memo call passed as a later argument of a generic HOC still memoizes its own first argument; the wrapped component is anonymous.
      code: tsx`
        const App = compose(enhance, memo(() => <div />));
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "anonymous",
            displayName: "none",
            forwardRef: false,
            hookCalls: 0,
            memo: true,
          }),
        },
        messageId: "default",
      }],
    },
    {
      code: tsx`
        const App = compose(enhance, forwardRef(() => <div />));
      `,
      errors: [{
        data: {
          json: JSON.stringify({
            name: "anonymous",
            displayName: "none",
            forwardRef: true,
            hookCalls: 0,
            memo: false,
          }),
        },
        messageId: "default",
      }],
    },
  ],
  valid: [
    // Array pattern element defaults are not component definitions.
    tsx`
      const [Nav = () => <div />] = arr;
    `,
    tsx`
      const [Nav = (() => <div />) as any] = arr;
    `,
    // memo's propsAreEqual comparator is not the wrapped component; it must not inherit the surrounding binding or be reported even when it returns JSX.
    tsx`
      const App = memo(ComponentImpl, () => <div />);
    `,
    tsx`
      const App = memo(ComponentImpl, (() => <div />) as any);
    `,
    tsx`
      const App = memo(ComponentImpl, function Compare() { return <div />; });
    `,
    tsx`
      const App = memo(forwardRef(ComponentImpl), () => <div />);
    `,
    tsx`
      function app() {
          useEffect(() => {});
      }
    `,
    tsx`
      function app() {
          "use memo";
      }
    `,
    tsx`
      function app() {
          "use no memo";
      }
    `,
    tsx`
      function ParentComponent() {
        function useNestedState() {
          useState();
        }

        return "not JSX";
      }
    `,
    tsx`
      export default function () {
          "use memo";
      }
    `,
    "const StringComponent = () => 'text';",
    "const ConditionalComponent = () => condition ? <div /> : 'loading';",
    "const ArrayComponent = () => [<div key='item' />, 'text'];",
    "const fact = allSettled.map((x) => (x.status === 'fulfilled' ? <div /> : null))",
    "const fact = allSettled.map((x) => (x.status === 'fulfilled' ? format(x.value) : null))",
    "const fact = data.flatMap((x) => x?.name || []) || []",
    "const fact = allSettled.mapLike((x) => (x.status === 'fulfilled' ? format(x.value) : null))",
    tsx`
      const rule = new InputRule(pattern, (state, match) => {
        if (match == null) return null;
        return state.tr.delete(0, 1);
      });
    `,
    tsx`
      export const action = (() => {
        return null;
      });
    `,
    tsx`
      export const action = (() => {
        return null;
      }) as ActionFUnction;
    `,
    tsx`
      export const action = (() => {
        return null;
      }) satisfies ActionFUnction;
    `,
    tsx`
      export const action = (() => {
        return null;
      }) as ActionFUnction satisfies ActionFUnction;
    `,
    // --------------------------------------------------------------------------
    // Tests for type expression parent traversal (isFunctionComponentDefinition, packages/core/src/function-component.ts)
    // Ensures contextual exclusions correctly apply through type expression wrappers
    // --------------------------------------------------------------------------
    // Anonymous function in arbitrary call expression wrapped in `as` — excluded by DoNotIncludeFunctionDefinedAsArbitraryCallExpressionCallback
    "someFunction((() => null) as any)",
    "someFunction((() => null) satisfies any)",
    "someFunction((() => null)! as any satisfies any)",
    // Anonymous function in .map() wrapped in type expressions — excluded by DoNotIncludeFunctionDefinedAsArrayMapCallback
    "items.map((() => <div />) as any)",
    "items.map((() => <div />) satisfies any)",
    "items.map((() => <div />)! as any)",
    // Callee of .map() wrapped in type expressions — excluded by DoNotIncludeFunctionDefinedAsArrayMapCallback
    "(items.map as any)((x) => <div />)",
    "(items.map satisfies typeof items.map)((x) => <div />)",
    // Named function passed to createElement wrapped in a type expression — still
    // excluded because isCreateElementChildrenArgument itself unwraps type
    // expressions (packages/core/src/create-element.ts)
    "React.createElement('div', null, (function App() { return <div />; }) as any)",
    // Anonymous function in .flatMap() wrapped in type expressions — excluded by DoNotIncludeFunctionDefinedAsArrayFlatMapCallback
    "items.flatMap((() => <div />) as any)",
    "items.flatMap((() => <div />) satisfies any)",
    // Anonymous function in array expression wrapped in type expressions — excluded by DoNotIncludeFunctionDefinedAsArrayExpressionElement
    "[(() => <div />) as any]",
    "[(() => <div />) satisfies any]",
    "[(() => <div />)! as any satisfies any]",
  ],
});
