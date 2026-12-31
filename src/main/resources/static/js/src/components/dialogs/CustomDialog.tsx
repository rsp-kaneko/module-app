import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Typography } from "@mui/material";
import { FC, ReactNode } from "react";

type Props = {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    subTitle?: string;
    icon?: ReactNode;
    maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
    actionButton?: ReactNode;
}

const CustomDialog: FC<Props> = ({
    open,
    onClose,
    title,
    children,
    subTitle = undefined,
    icon = undefined,
    maxWidth = "md",
    actionButton = undefined
}) => {

    return (
        <Dialog open={open} maxWidth={maxWidth} fullWidth>
            <DialogTitle sx={{
                backgroundColor: "#357",
                color: "#fff",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2
                }}>
                    {icon && (
                        <Box sx={{
                            backgroundColor: "#fff",
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            color: "#333",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center"
                        }}>
                            {icon}
                        </Box>
                    )}
                    <Box sx={{
                        display: "flex",
                        flexDirection: "column"
                    }}>
                        <Typography component="h5" sx={{fontSize: "1.2rem", fontWeight: "bold"}}>{title}</Typography>
                        {subTitle && (
                            <Typography variant="caption" sx={{color: "#ccc"}}>{subTitle}</Typography>
                        )}
                    </Box>
                </Box>
            </DialogTitle>
            <DialogContent sx={{
                backgroundColor: "#357",
                color: "#fff"
            }}>
                {children}
            </DialogContent>
            <Divider />
            <DialogActions sx={{
                backgroundColor: "#357",
                color: "#fff"
            }}>
                <Button
                    variant="text"
                    color="inherit"
                    onClick={onClose}
                >
                    閉じる
                </Button>
                {actionButton && (
                    actionButton
                )}
            </DialogActions>
        </Dialog>
    );
};

export default CustomDialog;