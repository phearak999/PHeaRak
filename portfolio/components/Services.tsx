import type { IconType } from "react-icons";
import {
  FaBolt,
  FaChartLine,
  FaCompassDrafting,
  FaFileInvoiceDollar,
  FaLightbulb,
  FaNetworkWired,
} from "react-icons/fa6";
import { services, type ServiceIconId } from "@/data/content";

const serviceIcons: Record<ServiceIconId, IconType> = {
  bolt: FaBolt,
  lightbulb: FaLightbulb,
  network: FaNetworkWired,
  drafting: FaCompassDrafting,
  invoice: FaFileInvoiceDollar,
  chart: FaChartLine,
};

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="content">
        <div className="title" data-aos="fade-up">
          <span>{services.sectionTitle}</span>
        </div>

        <div className="boxes">
          {services.items.map((service, index) => {
            const Icon = serviceIcons[service.icon];

            return (
              <div
                className="box"
                key={service.title}
                data-aos="fade-up"
                data-aos-delay={String(index * 50)}
              >
                <div className="icon">
                  <Icon aria-hidden="true" />
                </div>
                <div className="topic">{service.title}</div>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
