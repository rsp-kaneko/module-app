import { Settings } from "@mui/icons-material";
import { FC } from "react";
import CustomDialog from "./CustomDialog";
import { Bike } from "../../hooks/useBike";

type Props = {
    selectBike: Bike | null;
    open: boolean;
    onClose: () => void;
};

const PartsItemsDialog: FC<Props> = ({
    selectBike,
    open,
    onClose
}) => {

    return (
        <CustomDialog
            open={open}
            onClose={onClose}
            maxWidth="xl"
            title={selectBike?.modelName!}
            subTitle="各種パーツデータ"
            icon={<Settings />}
        >
            test
        </CustomDialog>
    )
};

export default PartsItemsDialog;