import{r as M,u as H,_ as N,a as d,j as e}from"./iframe-ByrhJG7W.js";import{g as w,a as z,s as y,c as A,b as E,d as I}from"./TransitionGroupContext-BDlzvJpX.js";import{P as ce,T as t,B as h}from"./Box-C0Wsdno_.js";import{m as de,B}from"./Button-DdkWw_zX.js";import"./preload-helper-C1FmrZbK.js";function le(a){return w("MuiCard",a)}z("MuiCard",["root"]);const pe=["className","raised"],he=a=>{const{classes:r}=a;return E({root:["root"]},le,r)},ye=y(ce,{name:"MuiCard",slot:"Root",overridesResolver:(a,r)=>r.root})(()=>({overflow:"hidden"})),ue=M.forwardRef(function(r,s){const o=H({props:r,name:"MuiCard"}),{className:l,raised:n=!1}=o,p=N(o,pe),i=d({},o,{raised:n}),c=he(i);return e.jsx(ye,d({className:A(c.root,l),elevation:n?8:void 0,ref:s,ownerState:i},p))});function me(a){return w("MuiCardActions",a)}z("MuiCardActions",["root","spacing"]);const xe=["disableSpacing","className"],ge=a=>{const{classes:r,disableSpacing:s}=a;return E({root:["root",!s&&"spacing"]},me,r)},ve=y("div",{name:"MuiCardActions",slot:"Root",overridesResolver:(a,r)=>{const{ownerState:s}=a;return[r.root,!s.disableSpacing&&r.spacing]}})(({ownerState:a})=>d({display:"flex",alignItems:"center",padding:8},!a.disableSpacing&&{"& > :not(style) ~ :not(style)":{marginLeft:8}})),be=M.forwardRef(function(r,s){const o=H({props:r,name:"MuiCardActions"}),{disableSpacing:l=!1,className:n}=o,p=N(o,xe),i=d({},o,{disableSpacing:l}),c=ge(i);return e.jsx(ve,d({className:A(c.root,n),ownerState:i,ref:s},p))});function fe(a){return w("MuiCardContent",a)}z("MuiCardContent",["root"]);const Ce=["className","component"],Te=a=>{const{classes:r}=a;return E({root:["root"]},fe,r)},je=y("div",{name:"MuiCardContent",slot:"Root",overridesResolver:(a,r)=>r.root})(()=>({padding:16,"&:last-child":{paddingBottom:24}})),Re=M.forwardRef(function(r,s){const o=H({props:r,name:"MuiCardContent"}),{className:l,component:n="div"}=o,p=N(o,Ce),i=d({},o,{component:n}),c=Te(i);return e.jsx(je,d({as:n,className:A(c.root,l),ownerState:i,ref:s},p))});function Se(a){return w("MuiCardHeader",a)}const U=z("MuiCardHeader",["root","avatar","action","content","title","subheader"]),Be=["action","avatar","className","component","disableTypography","subheader","subheaderTypographyProps","title","titleTypographyProps"],Me=a=>{const{classes:r}=a;return E({root:["root"],avatar:["avatar"],action:["action"],content:["content"],title:["title"],subheader:["subheader"]},Se,r)},He=y("div",{name:"MuiCardHeader",slot:"Root",overridesResolver:(a,r)=>d({[`& .${U.title}`]:r.title,[`& .${U.subheader}`]:r.subheader},r.root)})({display:"flex",alignItems:"center",padding:16}),Ne=y("div",{name:"MuiCardHeader",slot:"Avatar",overridesResolver:(a,r)=>r.avatar})({display:"flex",flex:"0 0 auto",marginRight:16}),we=y("div",{name:"MuiCardHeader",slot:"Action",overridesResolver:(a,r)=>r.action})({flex:"0 0 auto",alignSelf:"flex-start",marginTop:-4,marginRight:-8,marginBottom:-4}),ze=y("div",{name:"MuiCardHeader",slot:"Content",overridesResolver:(a,r)=>r.content})({flex:"1 1 auto"}),Ae=M.forwardRef(function(r,s){const o=H({props:r,name:"MuiCardHeader"}),{action:l,avatar:n,className:p,component:i="div",disableTypography:c=!1,subheader:te,subheaderTypographyProps:oe,title:se,titleTypographyProps:ne}=o,ie=N(o,Be),m=d({},o,{component:i,disableTypography:c}),u=Me(m);let x=se;x!=null&&x.type!==t&&!c&&(x=e.jsx(t,d({variant:n?"body2":"h5",className:u.title,component:"span",display:"block"},ne,{children:x})));let g=te;return g!=null&&g.type!==t&&!c&&(g=e.jsx(t,d({variant:n?"body2":"body1",className:u.subheader,color:"text.secondary",component:"span",display:"block"},oe,{children:g}))),e.jsxs(He,d({className:A(u.root,p),as:i,ref:s,ownerState:m},ie,{children:[n&&e.jsx(Ne,{className:u.avatar,ownerState:m,children:n}),e.jsxs(ze,{className:u.content,ownerState:m,children:[x,g]}),l&&e.jsx(we,{className:u.action,ownerState:m,children:l})]}))}),Ee=I(e.jsx("path",{d:"M17 12h-5v5h5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1zm3 18H5V8h14z"}),"Event"),Ie=I(e.jsx("path",{d:"M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7m0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5"}),"LocationOn"),Ue=I([e.jsx("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8"},"0"),e.jsx("path",{d:"M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"},"1")],"Schedule"),v=({title:a,subtitle:r,children:s,actions:o,animated:l=!0,hoverable:n=!1,sx:p,...i})=>{const c=e.jsxs(ue,{elevation:2,sx:{borderRadius:3,overflow:"hidden",background:"linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",border:"1px solid rgba(0, 0, 0, 0.05)",transition:"all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",...n&&{"&:hover":{transform:"translateY(-8px)",boxShadow:"0 20px 40px rgba(0,0,0,0.1)",border:"1px solid rgba(25, 118, 210, 0.2)"}},...p},...i,children:[(a||r)&&e.jsx(Ae,{sx:{pb:1,background:"linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)","& .MuiCardHeader-title":{fontWeight:600,fontSize:"1.25rem",color:"text.primary"},"& .MuiCardHeader-subheader":{fontSize:"0.875rem",color:"text.secondary",mt:.5}},title:a&&e.jsx(t,{variant:"h6",children:a}),subheader:r&&e.jsx(t,{variant:"body2",color:"text.secondary",children:r})}),e.jsx(Re,{sx:{p:3,"&:last-child":{pb:o?2:3}},children:s}),o&&e.jsx(be,{sx:{p:2,pt:0,gap:1,justifyContent:"flex-end",background:"rgba(0, 0, 0, 0.02)"},children:o})]});return l?e.jsx(de.div,{initial:{opacity:0,y:20,scale:.95},animate:{opacity:1,y:0,scale:1},transition:{duration:.4,ease:[.4,0,.2,1]},children:c}):c};v.__docgenInfo={description:"",methods:[],displayName:"Card",props:{title:{required:!1,tsType:{name:"string"},description:""},subtitle:{required:!1,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},actions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},animated:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},hoverable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}},composes:["Omit"]};const Le={title:"Shared/UI/Card",component:v,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{title:{control:{type:"text"}},subtitle:{control:{type:"text"}},animated:{control:{type:"boolean"}},hoverable:{control:{type:"boolean"}}}},b={args:{title:"Basic Card",children:e.jsx(t,{variant:"body1",children:"This is a basic card with some content. It demonstrates the default styling and behavior."})}},f={args:{title:"Event Card",subtitle:"Upcoming Event",children:e.jsxs(h,{children:[e.jsx(t,{variant:"body1",gutterBottom:!0,children:"React Conference 2024"}),e.jsx(t,{variant:"body2",color:"text.secondary",children:"Join us for an amazing conference about React development and best practices."})]})}},C={args:{title:"Event Details",subtitle:"Conference",children:e.jsxs(h,{children:[e.jsxs(h,{sx:{display:"flex",alignItems:"center",mb:1},children:[e.jsx(Ue,{sx:{mr:1,fontSize:20}}),e.jsx(t,{variant:"body2",children:"Dec 15, 2024"})]}),e.jsxs(h,{sx:{display:"flex",alignItems:"center",mb:1},children:[e.jsx(Ie,{sx:{mr:1,fontSize:20}}),e.jsx(t,{variant:"body2",children:"Moscow, Russia"})]}),e.jsx(t,{variant:"body1",sx:{mt:2},children:"Learn about the latest React features and best practices from industry experts."})]}),actions:e.jsxs(e.Fragment,{children:[e.jsx(B,{variant:"secondary",size:"small",children:"Cancel"}),e.jsx(B,{variant:"primary",size:"small",children:"Register"})]})}},T={args:{title:"Hoverable Card",subtitle:"Hover to see effect",hoverable:!0,children:e.jsx(t,{variant:"body1",children:"This card has a hover effect. Move your mouse over it to see the animation."})}},j={args:{title:"Static Card",subtitle:"No animations",animated:!1,children:e.jsx(t,{variant:"body1",children:"This card doesn't have any entrance animations."})}},R={args:{title:"Tech Meetup",subtitle:"Networking Event",hoverable:!0,children:e.jsxs(h,{children:[e.jsxs(h,{sx:{display:"flex",alignItems:"center",mb:2},children:[e.jsx(Ee,{sx:{mr:1,color:"primary.main"}}),e.jsx(t,{variant:"h6",children:"React & TypeScript Workshop"})]}),e.jsx(t,{variant:"body2",color:"text.secondary",sx:{mb:2},children:"Hands-on workshop covering advanced React patterns and TypeScript integration."}),e.jsxs(h,{sx:{display:"flex",gap:1,flexWrap:"wrap"},children:[e.jsx(t,{variant:"caption",sx:{bgcolor:"primary.light",color:"primary.contrastText",px:1,py:.5,borderRadius:1},children:"React"}),e.jsx(t,{variant:"caption",sx:{bgcolor:"secondary.light",color:"secondary.contrastText",px:1,py:.5,borderRadius:1},children:"TypeScript"})]})]}),actions:e.jsxs(e.Fragment,{children:[e.jsx(B,{variant:"secondary",size:"small",children:"Details"}),e.jsx(B,{variant:"primary",size:"small",children:"Join"})]})}},S={render:()=>e.jsxs(h,{sx:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:3},children:[e.jsx(v,{title:"Card 1",hoverable:!0,children:e.jsx(t,{variant:"body1",children:"First card content"})}),e.jsx(v,{title:"Card 2",hoverable:!0,children:e.jsx(t,{variant:"body1",children:"Second card content"})}),e.jsx(v,{title:"Card 3",hoverable:!0,children:e.jsx(t,{variant:"body1",children:"Third card content"})})]})};var W,k,_;b.parameters={...b.parameters,docs:{...(W=b.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    title: 'Basic Card',
    children: <Typography variant="body1">\r
        This is a basic card with some content. It demonstrates the default styling and behavior.\r
      </Typography>
  }
}`,...(_=(k=b.parameters)==null?void 0:k.docs)==null?void 0:_.source}}};var P,$,L;f.parameters={...f.parameters,docs:{...(P=f.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    title: 'Event Card',
    subtitle: 'Upcoming Event',
    children: <Box>\r
        <Typography variant="body1" gutterBottom>\r
          React Conference 2024\r
        </Typography>\r
        <Typography variant="body2" color="text.secondary">\r
          Join us for an amazing conference about React development and best practices.\r
        </Typography>\r
      </Box>
  }
}`,...(L=($=f.parameters)==null?void 0:$.docs)==null?void 0:L.source}}};var D,q,V;C.parameters={...C.parameters,docs:{...(D=C.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    title: 'Event Details',
    subtitle: 'Conference',
    children: <Box>\r
        <Box sx={{
        display: 'flex',
        alignItems: 'center',
        mb: 1
      }}>\r
          <Schedule sx={{
          mr: 1,
          fontSize: 20
        }} />\r
          <Typography variant="body2">Dec 15, 2024</Typography>\r
        </Box>\r
        <Box sx={{
        display: 'flex',
        alignItems: 'center',
        mb: 1
      }}>\r
          <LocationOn sx={{
          mr: 1,
          fontSize: 20
        }} />\r
          <Typography variant="body2">Moscow, Russia</Typography>\r
        </Box>\r
        <Typography variant="body1" sx={{
        mt: 2
      }}>\r
          Learn about the latest React features and best practices from industry experts.\r
        </Typography>\r
      </Box>,
    actions: <>\r
        <Button variant="secondary" size="small">Cancel</Button>\r
        <Button variant="primary" size="small">Register</Button>\r
      </>
  }
}`,...(V=(q=C.parameters)==null?void 0:q.docs)==null?void 0:V.source}}};var O,F,J;T.parameters={...T.parameters,docs:{...(O=T.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    title: 'Hoverable Card',
    subtitle: 'Hover to see effect',
    hoverable: true,
    children: <Typography variant="body1">\r
        This card has a hover effect. Move your mouse over it to see the animation.\r
      </Typography>
  }
}`,...(J=(F=T.parameters)==null?void 0:F.docs)==null?void 0:J.source}}};var G,Y,K;j.parameters={...j.parameters,docs:{...(G=j.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    title: 'Static Card',
    subtitle: 'No animations',
    animated: false,
    children: <Typography variant="body1">\r
        This card doesn't have any entrance animations.\r
      </Typography>
  }
}`,...(K=(Y=j.parameters)==null?void 0:Y.docs)==null?void 0:K.source}}};var Q,X,Z;R.parameters={...R.parameters,docs:{...(Q=R.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    title: 'Tech Meetup',
    subtitle: 'Networking Event',
    hoverable: true,
    children: <Box>\r
        <Box sx={{
        display: 'flex',
        alignItems: 'center',
        mb: 2
      }}>\r
          <Event sx={{
          mr: 1,
          color: 'primary.main'
        }} />\r
          <Typography variant="h6">React & TypeScript Workshop</Typography>\r
        </Box>\r
        <Typography variant="body2" color="text.secondary" sx={{
        mb: 2
      }}>\r
          Hands-on workshop covering advanced React patterns and TypeScript integration.\r
        </Typography>\r
        <Box sx={{
        display: 'flex',
        gap: 1,
        flexWrap: 'wrap'
      }}>\r
          <Typography variant="caption" sx={{
          bgcolor: 'primary.light',
          color: 'primary.contrastText',
          px: 1,
          py: 0.5,
          borderRadius: 1
        }}>\r
            React\r
          </Typography>\r
          <Typography variant="caption" sx={{
          bgcolor: 'secondary.light',
          color: 'secondary.contrastText',
          px: 1,
          py: 0.5,
          borderRadius: 1
        }}>\r
            TypeScript\r
          </Typography>\r
        </Box>\r
      </Box>,
    actions: <>\r
        <Button variant="secondary" size="small">Details</Button>\r
        <Button variant="primary" size="small">Join</Button>\r
      </>
  }
}`,...(Z=(X=R.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,re,ae;S.parameters={...S.parameters,docs:{...(ee=S.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => <Box sx={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 3
  }}>\r
      <Card title="Card 1" hoverable>\r
        <Typography variant="body1">First card content</Typography>\r
      </Card>\r
      <Card title="Card 2" hoverable>\r
        <Typography variant="body1">Second card content</Typography>\r
      </Card>\r
      <Card title="Card 3" hoverable>\r
        <Typography variant="body1">Third card content</Typography>\r
      </Card>\r
    </Box>
}`,...(ae=(re=S.parameters)==null?void 0:re.docs)==null?void 0:ae.source}}};const De=["Basic","WithSubtitle","WithActions","Hoverable","WithoutAnimation","EventCard","CardGrid"];export{b as Basic,S as CardGrid,R as EventCard,T as Hoverable,C as WithActions,f as WithSubtitle,j as WithoutAnimation,De as __namedExportsOrder,Le as default};
