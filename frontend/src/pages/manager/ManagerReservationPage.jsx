import { HandoverActions } from '../../components/reservations/HandoverActions'
import { ReservationDetail } from '../../components/reservations/ReservationDetail'

export function ManagerReservationPage() {
  return (
    <ReservationDetail
      backPath="/manager/reservations"
      renderActions={(reservation) => <HandoverActions reservation={reservation} />}
    />
  )
}
