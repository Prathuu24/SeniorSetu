<<<<<<< HEAD
/* React hooks and the htm binding (JSX-like templates, no build step) */
=======
/* React hooks, htm binding (JSX-like templates without a build step) */
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
const {useState,useEffect}=React;
const h=(t,p,...c)=>{if(p&&'class' in p){p={...p,className:p.class};delete p.class}return React.createElement(t,p,...c)};
const html=htm.bind(h);
