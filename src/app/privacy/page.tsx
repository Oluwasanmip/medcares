import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata={title:"Privacy information"};
export default function Privacy() {
 return <LegalPage title="Privacy information" crumb="Privacy" intro="How this website handles information in your browser." sections={[
  {h:"Browser preferences",p:"Your appearance preferences, saved items and recently viewed pages may be stored on this device. You can remove this information through your browser settings."},
  {h:"Visit planner",p:"The visit planner prepares a summary in your browser. It does not send a booking request. Portal changes are stored for the current tab. Avoid entering personal or medical information."},
  {h:"Interactive map",p:"The map is provided by OpenStreetMap. If you choose to use your location, your browser asks for permission and approximate coordinates are shared with the map provider to display your position."},
  {h:"External links",p:"External websites have their own privacy information. Review it before sharing personal details with those services."}
 ]}/>;
}
