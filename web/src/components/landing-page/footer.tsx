import { PROJECT_NAME_JP } from "@/lib/constants"
import { Link } from "react-router"
import { IrohaLogo } from "../designs/iroha-logo"

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 p-4 md:p-8 lg:px-40">
      <p>
        Created by{" "}
        <a
          href="https://shimamura.dev"
          target="_blank"
          className="font-architects-daughter"
        >
          Syifai
        </a>
      </p>
      <Link to="/" className="flex items-center gap-2">
        <div className="flex size-10 items-center justify-center rounded-lg text-background">
          <IrohaLogo className="size-6" />
        </div>
        <span className="font-semibold">{PROJECT_NAME_JP}</span>
      </Link>
    </footer>
  )
}
