import NextAuth from "next-auth"
 import Credentials from "next-auth/providers/credentials"
 import connecttoDB from "@/src/lib/db"
 import User from "@/src/models/usermodel"
 import bcrypt from "bcryptjs"
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
        credentials:{
        email:{label:"email",type:"email"},
        password:{label:"password",type:"password"}
        },
        async authorize(credentials,request){
           
await connecttoDB()
const email=credentials.email
const password=credentials.password as string
const user= await User.findOne({email})
if(!user){
    throw new Error("No user found with the given email")
}
const isMatch=await bcrypt.compare(password,user.password)
if(!isMatch){
    throw new Error("incorrect password")
}
return{
    id:user._id.tostring(),
    email:user.email,
    name:user.name,
    role:user.role
}
          
        }
    })
  ],
  callbacks:{
    // token ke andeer user info store krna
    async jwt({token,user}){
        if(user){
            token.id=user.id
            token.email=user.email
            token.name=user.name
            token.role=user.role

        }
        return token
    },
    session({session,token}){
        if(session.user){
            session.user.id=token.id as string
            session.user.email=token.email as string
            session.user.name=token.name as string
            session.user.role=token.role as string
        }
        return session
    }
  },
  pages:{
signIn:"/login",
error:"/login"
  },
  session:{
    strategy:"jwt",
    maxAge:30*24*60*60*1000//30 days
  },
    secret:process.env.AUTH_SECRET
})























































