import { useClientReport } from "@/hooks/useClients"
import { ReportView } from "./ReportView"

export function ReportPage() {
  const { data: reportData = [], isLoading } = useClientReport()

  return (
    <ReportView 
      data={reportData} 
      isLoading={isLoading} 
    />
  )
}
