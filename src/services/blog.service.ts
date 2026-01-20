import { env } from "@/env";

const API_URL = env.API_URL;

//* No Dynamic and No { cache: no-store } : SSG -> Static Page
//* { cache: no-store } : SSR -> Dynamic Page
//* next: { revalidate: 10 } : ISR -> Mix between static and 


interface ServiceOption{
    cache?:RequestCache;
    revalidate?:number
}
interface GetBlogsParams{
    isFeatured?: boolean;
    search?: string
}

export const blogService = {
    getBlogPosts: async function (
            params?:GetBlogsParams,
            options?:ServiceOption
        
    ) {
        try {
            // const res = await fetch(`${API_URL}/posts`, {next:{revalidate:10}});

            const url = new URL(`${API_URL}/posts`)

            if(params){
                Object.entries(params).forEach(([keyof, value])=>{
                    if(value !== undefined && value !==null && value!==""){
                        url.searchParams.append(keyof, value)
                    }
                })
            }

            const config:RequestInit = {};

            if(options?.cache){
                config.cache = options.cache;
            }

            if (options?.revalidate) {
                config.next = {revalidate: options.revalidate}
            }
            
            // const res = await fetch(`${API_URL}/posts`);
            const res = await fetch(url.toString(), config)

            const data = await res.json();

            // example for feature reference
            // if(data.success){
            //     return
            // }

            return {data: data, error:null}

        } catch (error) {
            return {
                data:null,
                error:{
                    message:"Someting went wrong"
                }
            }
        }
    }
}