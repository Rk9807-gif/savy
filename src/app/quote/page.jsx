import { createClient } from "../server";

export default async function Page() {
    const supabase = await createClient();
    const {data:quotes} = await supabase
        .from("Quotes")
        .select('*')
        .order("created_at", { ascending : false});

    return(
        <div className="min-h-screen bg-gray-200 flex justify-center items-center gap-5">
            {
                quotes?.map((q,i) =>(
                    <div key={i} className="w-64 h-32 text-black font-extrathin font-serif rounded-sm shadow-md bg-white p-5">
                        <blockquote className="italic">
                            "{q.quote}"
                        </blockquote>
                        <div className="m-2 text-xs text-right">
                            -{q.author}
                        </div>
                    </div>
                
                ))
            }
        
        </div>
    );
    
}