import { Box } from "@mui/material";
import { FC } from "react";

const RootAside: FC = () => {
    return (
        <aside>
            <Box sx={{
                position: "fixed",
                width: 320,
                backgroundColor: "#777",
                left: 0,
                top: 0,
                bottom: 0,
                display: {xs: "none", md: "block"}
            }}>
                
            </Box>
        </aside>
    )
}

export default RootAside