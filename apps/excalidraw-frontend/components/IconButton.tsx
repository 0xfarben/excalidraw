import { Button } from "@repo/ui/components/button";
import { ReactNode } from "react";

export function IconButton({ icon, onClick, activated } :{
    icon: ReactNode,
    onClick: () => void,
    activated: boolean
}){
    return <div>
        <Button variant={ activated ? "primary" : "secondary"} size="sm" className="pointer m-2" onClick={onClick}>
            {/* <ArrowRight className="h-4 w-4" /> */}
            {icon}
        </Button>
    </div>
}