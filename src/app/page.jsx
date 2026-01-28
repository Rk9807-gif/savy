import { redirect } from "next/navigation";
import { createClient } from "./server"; // Import your SERVER client

export default async function Home() {
  
  const client = await createClient();
  const { data: { user } } = await client.auth.getUser();

  if (user) {
    redirect("/chat");
  } else {

    redirect("/login");
  }

}