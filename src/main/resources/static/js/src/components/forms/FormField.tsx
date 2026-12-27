import { Box, Typography } from "@mui/material"
import { FC, ReactNode } from "react"

type Props = {
    label: string
    required?: boolean
    children: ReactNode
}

const FormField: FC<Props> = ({
    label,
    required = false,
    children
}) => {
    return (
        <Box>
            <Typography sx={{color: "#fff", fontWeight: "bold", fontSize: "0.9rem", mb: 0.5}}>
                {label}{required && "（必須）"}
            </Typography>
            {children}
        </Box>
    )
}

export default FormField
