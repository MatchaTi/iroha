import { Button } from "../ui/button"
import { FigmaIcon } from "./figma-icon"
import { GithubIcon } from "./github-icon"

export function Banner() {
  return (
    <section className="relative flex w-full flex-col justify-between gap-4 bg-primary p-4 px-4 lg:flex-row lg:bg-transparent lg:px-[440px]">
      <div className="absolute inset-0 z-1 hidden h-full w-full lg:flex lg:items-center lg:justify-center lg:px-[400px]">
        <img src="/banner.svg" alt="Banner" />
      </div>
      <section className="z-10 flex flex-col gap-8 lg:flex-row">
        <div className="size-28 lg:size-28">
          <img src="/iroha-logo.svg" alt="Iroha" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-medium text-white lg:text-[2vw]">
            Iroha → Figma <br className="hidden lg:inline" />
            plugin is here!
          </h2>
          <p className="text-white">
            Export your design system into Figma a <br />
            few clicks fully documented.
          </p>
          <Button
            size={"lg"}
            className={"bg-white px-8 py-6 text-black hover:bg-gray-100"}
          >
            How it works
          </Button>
        </div>
      </section>

      <section className="z-10 flex items-center gap-4 lg:gap-8">
        <a
          href="https://www.figma.com/community/plugin/1695342218869292207/design-system-generator"
          target="_blank"
          className="flex rounded-xl bg-black p-4"
        >
          <FigmaIcon className="size-full lg:size-28" />
        </a>
        <a
          href="https://github.com/MatchaTi/iroha"
          target="_blank"
          className="flex rounded-xl bg-white p-4"
        >
          <GithubIcon className="size-full lg:size-28" />
        </a>
      </section>
    </section>
  )
}
