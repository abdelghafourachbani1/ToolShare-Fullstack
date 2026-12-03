import { CancelReservation } from '../../components/reservations/CancelReservation'
import { ReservationDetail } from '../../components/reservations/ReservationDetail'

export function MyReservationPage() {
  return (
    <ReservationDetail
      backPath="/reservations"
      renderActions={(reservation) => <CancelReservation reservation={reservation} />}
    />
  )
}
