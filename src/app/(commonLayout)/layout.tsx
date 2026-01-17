import { Navbar } from "@/components/layout/Navbar";


function Commonlayout({children}:{children:React.ReactNode}) {
    return (
        <div>
           <Navbar/>
            {children}
        </div>
    );
}

export default Commonlayout;