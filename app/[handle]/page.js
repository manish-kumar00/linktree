import Link from "next/link"
//import index from "toastify"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { handle } = await params
   const client = await clientPromise;
    const db = client.db("bittree")
    const collection = db.collection("links")

  //if the handle is already claimed, you cannot create the bittree
  const item = await collection.findOne({handle})
  if(!item){
    return notFound()
  }

console.log(item);


        
   const item2 = {
  "_id": {
    "$oid": "6a07dab01a2b77b72a89ae4a"
  },
  "links": [
    {
      "link": "https://www.npmjs.com/package/react-toastify",
      "linktext": "Toastify"
    },
    {
      "link": "https://fonts.google.com/",
      "linktext": "Google"
    },
    {
      "link": "https://www.ag-grid.com/charts/react/fonts/",
      "linktext": "Grid"
    }
  ],
  "handle": "codewithharry1",
  "pic": "https://images.trvl-media.com/localexpert/1790496/71d84da1-ebdb-49a6-a1e2-75936c03475f.jpg?impolicy=resizecrop&rw=1005&rh=565"
}
                
  return <div className="flex min-h-screen bg-purple-400 justify-center items-start py-10">
  {item && <div className="photo flex justify-between flex-col items-center gap-4">
    <img src={item.pic} alt="" className="w-32 h-32 rounded-full object-cover"/>  
    <span className="font-bold">@{item.handle}</span>
    <span className="desc w-80 text-center">{item.desc}</span>
    <div className="links">
      {item.links.map((item, index)=>{
        return <Link key={index} href={item.link}> <div className=" bg-purple-100 px-2 shadow-lg py-4 flex justify-center rounded-md my-3 min-w-96"> 
          {item.linktext}
        
        </div></Link>
      })}
    </div>
    </div>}
  </div>
}