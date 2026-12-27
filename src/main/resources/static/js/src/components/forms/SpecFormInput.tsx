import { Add, Delete, Label, Notes } from "@mui/icons-material"
import { Box, Button, IconButton, Stack } from "@mui/material"
import { FC } from "react"
import FormInput from "./FormInput"
import { createSpecItem, SpecItem } from "../../utils/spec"

type Props = {
    items: SpecItem[]
    onChange: (items: SpecItem[]) => void
}

const SpecFormInput: FC<Props> = ({items, onChange}) => {
    const updateItem = (id: number, value: Partial<SpecItem>) => {
        onChange(items.map((item) => item.id === id ? {...item, ...value} : item))
    }

    return (
        <Stack spacing={1.5}>
            {items.map((item) => (
                <Box key={item.id} sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <Box sx={{
                        flex: 1,
                        minWidth: 0,
                        display: "grid",
                        gridTemplateColumns: {xs: "minmax(0, 1fr)", sm: "minmax(0, 2fr) minmax(0, 3fr)"},
                        gap: 1
                    }}>
                        <FormInput
                            type="text"
                            label="項目タイトル"
                            icon={<Label />}
                            value={item.title}
                            onChange={(e) => updateItem(item.id, {title: e.target.value})}
                        />
                        <FormInput
                            type="text"
                            label="項目内容"
                            icon={<Notes />}
                            value={item.content}
                            onChange={(e) => updateItem(item.id, {content: e.target.value})}
                        />
                    </Box>
                    <IconButton
                        size="small"
                        aria-label="項目を削除"
                        onClick={() => onChange(items.filter(({id}) => id !== item.id))}
                        sx={{color: "#fff"}}
                    >
                        <Delete />
                    </IconButton>
                </Box>
            ))}
            <Button
                variant="contained"
                color="warning"
                size="small"
                startIcon={<Add />}
                onClick={() => onChange([...items, createSpecItem()])}
                sx={{alignSelf: "flex-start"}}
            >
                項目を追加
            </Button>
        </Stack>
    )
}

export default SpecFormInput
