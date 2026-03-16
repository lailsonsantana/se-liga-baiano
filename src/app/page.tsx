
import { CallToAction } from "@/components/sections/CallToAction";
import { Home } from "@/components/sections/Home";
import { Home1 } from "@/components/sections/Home1";
import { Informations } from "@/components/sections/Informations";
import { Template } from "@/components/ui/Template";


export default function Page() {
  return (
    <main>
      <Template>
        <Home1 />
        <Home />
        <Informations/>
        <CallToAction />
      </Template>
    </main>
  );
}
