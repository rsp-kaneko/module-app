import { Avatar, Card, CardHeader, Typography } from "@mui/material"
import { FC, ReactNode } from "react"

type Props = {
    width?: number | string
    title?: string | undefined
    subTitle?: string | undefined
    avatarIcon?: string | ReactNode | undefined
    children: ReactNode
}

const CustomCard: FC<Props> = ({
    width = "100%",
    title = undefined,
    subTitle = undefined,
    avatarIcon = undefined,
    children
}) => {
    return (
        <Card sx={{
          width: {xs: "90%", md: width},
          mx: "auto",
          backgroundColor: "#aaa"
        }}>
            {title && (
                <CardHeader
                  avatar={(title && avatarIcon) && (
                    <Avatar sx={{ bgcolor: "#e5e5e5", color: "#555" }}>
                      {avatarIcon}
                    </Avatar>
                  )
                  }
                  title={
                    <Typography component="h5" sx={{color: "#fff", fontWeight: "bold", fontSize: "1.2rem"}}>{title}</Typography>
                  }
                  subheader={
                    subTitle && (
                        <Typography component="span" sx={{color: "#fff"}}>{subTitle}</Typography>
                    )
                  }
                />
            )}
            {children}
        </Card>
    )
}

export default CustomCard