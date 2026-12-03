import { HandoverActions } from '../../components/reservations/HandoverActions'
import { PendingActions } from '../../components/reservations/PendingActions'
import { ReservationDetail } from '../../components/reservations/ReservationDetail'

export function ManagerReservationPage() {
  return (
    <ReservationDetail
      backPath="/manager/reservations"
      renderActions={(reservation) => (
        <>
          <PendingActions reservation={reservation} />
          <HandoverActions reservation={reservation} />
        </>
      )}
    />
  )
}
