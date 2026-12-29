import { CalendarMonth, CurrencyYen, Factory, Save, TwoWheeler } from "@mui/icons-material"
import { alpha, Button, DialogActions, DialogContent, Stack } from "@mui/material"
import { Dispatch, FC, SetStateAction, useState, type SubmitEvent } from "react"
import FormField from "./FormField"
import FormInput from "./FormInput"
import SpecFormInput from "./SpecFormInput"
import { useRootContext } from "../../contexts/RootContext"
import { BikeData } from "../../hooks/useBike"
import { parseSpecJson, SpecItem, toSpecJson } from "../../utils/spec"

type Props = {
    data: BikeData
    setData: Dispatch<SetStateAction<BikeData>>
    loading: boolean
    onSubmit: (data: BikeData) => void
    onCancel: () => void
}

// 入力チェック（問題なければ undefined を返す）
const validate = (data: BikeData, specItems: SpecItem[]): string | undefined => {
    if (!data.modelName?.trim()) return "モデル名を入力してください"
    if (data.price !== undefined && (!Number.isInteger(data.price) || data.price < 0)) {
        return "価格は0以上の整数で入力してください"
    }
    if (!data.purchaseDate) return "購入日を入力してください"
    if (specItems.some(({title, content}) => !title.trim() && content.trim())) {
        return "スペックの項目タイトルを入力してください"
    }
    const titles = specItems.map(({title}) => title.trim()).filter(Boolean)
    if (new Set(titles).size !== titles.length) return "スペックの項目タイトルが重複しています"
    return undefined
}

// Dialog の中で使用する（入力欄だけスクロールし、ボタンは常に下部に表示）
const BikeForm: FC<Props> = ({data, setData, loading, onSubmit, onCancel}) => {
    const {SET_ALERT} = useRootContext()
    const [specItems, setSpecItems] = useState<SpecItem[]>(() => parseSpecJson(data.specJson))
    const isEdit = Boolean(data.id)

    const updateData = (value: Partial<BikeData>) => setData((prev) => ({...prev, ...value}))

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (loading) return

        const message = validate(data, specItems)
        if (message) {
            SET_ALERT({action: true, type: "error", message})
            return
        }
        onSubmit({
            ...data,
            makerName: data.makerName?.trim(),
            modelName: data.modelName?.trim(),
            specJson: toSpecJson(specItems)
        })
    }

    return (
        <form
            onSubmit={handleSubmit}
            style={{display: "flex", flexDirection: "column", flex: "1 1 auto", minHeight: 0}}
        >
            <DialogContent dividers sx={{px: {xs: 2, sm: 3}, borderColor: alpha("#fff", 0.4)}}>
                <Stack spacing={3}>
                    <FormField label="メーカー名">
                        <FormInput
                            type="text"
                            label="メーカー名"
                            icon={<Factory />}
                            value={data.makerName}
                            onChange={(e) => updateData({makerName: e.target.value})}
                        />
                    </FormField>
                    <FormField label="モデル名" required>
                        <FormInput
                            type="text"
                            label="モデル名"
                            icon={<TwoWheeler />}
                            value={data.modelName}
                            onChange={(e) => updateData({modelName: e.target.value})}
                        />
                    </FormField>
                    <FormField label="価格">
                        <FormInput
                            type="number"
                            label="価格"
                            icon={<CurrencyYen />}
                            value={data.price}
                            onChange={(e) => updateData({
                                price: e.target.value === "" ? undefined : Number(e.target.value)
                            })}
                        />
                    </FormField>
                    <FormField label="購入日" required>
                        <FormInput
                            type="date"
                            label="購入日"
                            icon={<CalendarMonth />}
                            value={data.purchaseDate}
                            onChange={(e) => updateData({purchaseDate: e.target.value})}
                        />
                    </FormField>
                    <FormField label="スペック">
                        <SpecFormInput items={specItems} onChange={setSpecItems} />
                    </FormField>
                </Stack>
            </DialogContent>
            <DialogActions sx={{px: {xs: 2, sm: 3}, py: 1.5}}>
                <Button onClick={onCancel} disabled={loading} sx={{color: "#fff"}}>
                    キャンセル
                </Button>
                <Button
                    variant="contained"
                    color="info"
                    startIcon={<Save />}
                    type="submit"
                    disabled={loading}
                    loading={loading}
                >
                    {isEdit ? "更新" : "登録"}
                </Button>
            </DialogActions>
        </form>
    )
}

export default BikeForm
