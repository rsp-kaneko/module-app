import { Avatar, Card, CardHeader, Typography } from "@mui/material"
import type { SxProps, Theme } from "@mui/material/styles"
import { FC, ReactNode } from "react"

type Props = {
    width?: number | string
    mobileWidth?: number | string
    title?: string | undefined
    subTitle?: string | undefined
    avatarIcon?: string | ReactNode | undefined
    sx?: SxProps<Theme>
    onClick?: () => void
    children: ReactNode
}

const CustomCard: FC<Props> = ({
    width = "100%",
    mobileWidth = "90%",
    title = undefined,
    subTitle = undefined,
    avatarIcon = undefined,
    sx = [],
    onClick = undefined,
    children
}) => {
    return (
        <Card onClick={onClick} sx={[
          {
            width: {xs: mobileWidth, md: width},
            height: "100%",
            mx: "auto",
            backgroundColor: "#357"
          },
          ...(Array.isArray(sx) ? sx : [sx])
        ]}>
            {title && (
                <CardHeader
                  avatar={(title && avatarIcon) && (
                    <Avatar sx={{ bgcolor: "#fff", color: "#555" }}>
                      {avatarIcon}
                    </Avatar>
                  )
                  }
                  title={
                    <Typography component="h5" sx={{color: "#fff", fontWeight: "bold", fontSize: "1.2rem", overflowWrap: "anywhere"}}>{title}</Typography>
                  }
                  subheader={
                    subTitle && (
                        <Typography component="span" sx={{color: "#ccc", overflowWrap: "anywhere"}}>{subTitle}</Typography>
                    )
                  }
                />
            )}
            {children}
        </Card>
    )
}

export default CustomCard