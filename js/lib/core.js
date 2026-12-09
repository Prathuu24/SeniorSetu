/* React hooks, htm binding (JSX-like templates without a build step) */
const {useState,useEffect}=React;
const h=(t,p,...c)=>{if(p&&'class' in p){p={...p,className:p.class};delete p.class}return React.createElement(t,p,...c)};
const html=htm.bind(h);
