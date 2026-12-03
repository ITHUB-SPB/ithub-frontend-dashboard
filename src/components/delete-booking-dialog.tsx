import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type BookingEntry = {
    id: number;
    phone: string;
};

type DeleteBookingDialogProps = {
    booking: BookingEntry;
    onConfirm: () => void;
    onClose: () => void;
};

export default function DeleteBookingDialog({
    booking,
    onConfirm,
    onClose,
}: DeleteBookingDialogProps) {
    return (
        <AlertDialog
            open={true}
            onOpenChange={(open) => {
                if (!open) onClose();
            }}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Удалить запись?</AlertDialogTitle>

                    <AlertDialogDescription>
                        Вы действительно хотите удалить запись для номера{" "}
                        <strong>{booking.phone}</strong>? Это действие нельзя
                        будет отменить.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel>Отмена</AlertDialogCancel>

                    <AlertDialogAction
                        variant="destructive"
                        onClick={onConfirm}
                    >
                        Удалить
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
