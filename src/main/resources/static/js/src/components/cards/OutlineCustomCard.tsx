import { alpha, Box } from "@mui/material";
import { FC, ReactNode } from "react";

type Props = {
    children: ReactNode;
};

const OutlineCustomCard: FC<Props> = (({children}) => {
    return (
        <Box sx={{
            backgroundColor: alpha("#579", 0.2),
            border: "6px solid #579",
            padding: {xs: 1.5, sm: 2},
            borderRadius: 6,
        }}>
            {children}
        </Box>
    );
});

export default OutlineCustomCard;