import { SERVICES } from "@/config/services";
import { useRunningContainers } from "@/hooks/use-running-containers";
import { FC } from "react";
import classes from "./main-page.module.css";

export const ServicesSection: FC = () => {
  const runningContainers = useRunningContainers();

  return (
    <section className={classes.servicesSection}>
      {SERVICES.map(({ title, containers, addresses }) => (
        <div key={title} className={classes.serviceCard}>
          <div className={classes.serviceCardHeader}>
            <h3 className={classes.serviceTitle}>{title}</h3>

            <ul className={classes.serviceContainersList}>
              {containers.map((container) => (
                <li
                  key={container}
                  className={classes.serviceContainer}
                  aria-disabled={!runningContainers?.includes(container)}
                  data-loading={!runningContainers}
                >
                  {container}
                </li>
              ))}
            </ul>
          </div>

          <ul className={classes.serviceAddressesList}>
            {addresses.map(({ address, browserAccessible, description }) => {
              const Link = browserAccessible ? "a" : "span";

              return (
                <li key={address} className={classes.serviceAddress}>
                  <Link
                    href={address}
                    className={classes.serviceAddressLink}
                    data-browser-accessible={browserAccessible}
                  >
                    {address}
                  </Link>

                  <p className={classes.serviceAddressDescription}>
                    {description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
};
