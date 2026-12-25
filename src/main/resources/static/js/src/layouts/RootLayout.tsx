import { FC, ReactNode } from "react";
import RootHeader from "./RootHeader";
import RootFooter from "./RootFooter";
import { Box } from "@mui/material";
import { useRootContext } from "../contexts/RootContext";
import RootAside from "./RootAside";

type Props = {
    children: ReactNode
}

const RootLayout: FC<Props> = ({children}) => {
    const {AUTH} = useRootContext()

    return (
        <>
            {AUTH.status !== "guest" && <RootAside />}
            <main>
                <Box sx={{
                    ml: AUTH.status === "guest" ? "none" : {xs: 0, md: "320px"}
                }}>
                    <RootHeader />
                    <Box sx={{m: 2}}>
                        {children}
                    </Box>
                </Box>
            </main>
            <RootFooter />
        </>
    )
}

export default RootLayout