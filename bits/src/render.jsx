import { useLayoutEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./bridge.css";

// Keeps the page's real HTML nodes, so links and click handlers still work.
function PageContent({ nodes }) {
  const ref = useRef(null);
  useLayoutEffect(() => { ref.current.append(...nodes); }, [nodes]);
  return <div ref={ref} className="bit-content" />;
}

export function render(el, Component, props, wrap, onFail) {
  const original = [...el.childNodes];
  el.replaceChildren();
  const root = createRoot(el, {
    onUncaughtError(error) {
      setTimeout(() => {
        root.unmount();
        el.replaceChildren(...original);
        onFail(error);
      });
    },
  });
  root.render(<Component {...props}>{wrap ? <PageContent nodes={original} /> : undefined}</Component>);
  return root;
}
