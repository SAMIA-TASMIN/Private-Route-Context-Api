Conntexts folder ->AuthContext.jsx ->

- import { createContext } from "react";

export const AuthContext = createContext(null)

-> export and create anaother component name AuthProvider
-> create component inside the return call the <authcontext>
->set a value
->recieve props exactly named children
->set children inside the components

``js
import React from "react";
import { AuthContext } from "./AuthContext";

const AuthProvider = ({ children }) => {
  const info = {
    name: "kaiser",
  };
  return <AuthContext value={info}>{children}</AuthContext>;
};
``

export default AuthProvider;
->in main.jsx wrap with the <Authprovider>

``js 
 <AuthProvider>
     <RouterProvider router={router} />,
   </AuthProvider>


## sharing users via context
``js
const createUser = (email, pass) => {
    return createUserWithEmailAndPassword(auth, email, pass);
  };

  const signin=(e,p)=>{
    return signInWithEmailAndPassword(auth,e,p)
  }

  const info = {
    createUser,
    signin
  };
   
``
- provider e createuser/sigin nam e function nilam jeno context er modde er value access kora jai.
- function ta 2 ta value nei and return kore firebase er function,jeta 3 ta value nei and context er value te set korar jonno ekta object e set kore dei.
- j component e use korte chai sekhane context k call kore nibo
- function ta k call kore as alaways promis jevabe resolve kore sevabe korbo

``js
const {createUser} = use(AuthContext)
  const handleReg =(e)=>{
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const pass = e.target.password.value;
    createUser(email,pass)
    .then(res=>{
      console.log(res);
    })
    .catch(e=>{
      console.log(e);
    })
  }
``



useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,u=>{
        console.log('inside the useEffect',u);
        setUser(u)
    })
    return ()=> {
        unsubscribe()
    }
},[])

ধরো তোমার ওয়েবসাইটে কেউ লগইন করে ঢুকেছে। পেজ আবার reload দিলেও তাকে logged-in ধরে রাখতে হবে।
onAuthStateChanged() automatically check করে:

👉 Logged in থাকলে তার details দেবে

👉 Logged out থাকলে বুঝিয়ে দেবে যে ইউজার নেই


## why within useEffect
1. Component mount হলে listener চালু হয়

React এ useEffect(() => {}, []) মানে component প্রথমবার লোড (mount) হলে effect রান হবে।
Authentication state change listener ও তখন সেট করা হয়।

2. Component unmount হলে listener বন্ধ হয়

return () => unsubscribe() অংশটা listener remove করে দেয়।
যদি এটা না করো, তাহলে:

Component বারবার rerender হলে multiple listener তৈরি হবে

console এ একই data অনেকবার print হবে

Memory leak সমস্যা হতে পারে

3. useEffect ছাড়া outside এ দিলে infinite loop হতে পারে

কারণ state update আবার component rerender করবে, আবার listener create হবে—চলতেই থাকবে।

- ami jodi chai user k onno jaigai share korte tahole state e set kore value te dibo


# Private Route

- src->Routes folder->privateRoute components->
- props hisebe children nilo
- ei component er peter modde/wrap kora hoi children hisebe asbe
- user logged in ache kina context theke destructure kore nibo
- jodi na thake tahole return kore dibo <Navigate to="/login/home/ex"> 
- else return korbo children k meanse jekhane jaite chaise sekhane pathai dibo 
- er pore main.jsx er modde j route k private route korte chai,sei route k path ta thik rakhbo
Components k change kore element korbo,oi component k privateRoute diye wrap kore nibo.
- mane component ta private route er children hisebe thakbe
## chuto duiti somossa
- reload korle login e niye jai karon user paina.firebase theke aste kichu somoi nei
- login korle login page ei rekhe dei

## solution of this problem
- set a loader
- provider e r modde ekta loader state set koro,by default true thakbe
- reg/login etc er somoii true thakbe
-useeffect e data load kore date set korar ppore ,loader ta set korbo false hisebe
- context er value object e set kore dibo jeno sob jaigai access kora jai
- ebar loader ta context theke destructure korbo private route e .
- jodi loader thake tahole return kore dibo samne r jaite dibo na
- login complete korar pore home e niye jawaar jonno navigate =useNavigate() use korbo
- promiser seshe navigate('/') dibo
- jodi kono private route visible but login chara access kora jai na amon kono route e jete chai,
- location = useLocation() use korbo
- private route uselocation call korbo.Login na thakle/user na thakle/j component er upor base kore private route banabo seta jodi na thake.tokhon amra j route e navigate kore di sekahne <Nvaigate state={location.path}> attribute hisebe state set kore dibo
- and j page e redirect kore,sekhane jai ,jodi state er value na thake tahole as usual j page e niye jai jabe,nahoi desired page e niye jabe
navigate(location?.state || '/') 


- question

how use location work and state works
- <Navigate> vs navigate = useNavigate()