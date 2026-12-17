import { Box } from "@mui/material";
import { FC } from "react";

const RootHeader: FC = () => {
    return (
        <header>
            <Box sx={{
                width: "100%",
                height: 64,
                backgroundColor: "#aaa",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 2
            }}>
                <Box
                    sx={{
                        color: "#fff",
                        fontWeight: "bold",
                        fontSize: "1.2rem"
                    }}
                >
                    Module App
                </Box>
            </Box>
        </header>
    )
}

export default RootHeader