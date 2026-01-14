import { ServiceItem } from '@/app/components/service-item';
import { ServicesSection } from '@/app/components/services-section';
import { Works } from '@/app/components/works';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { AdvantagesItem } from './components/advantages-item';
import { AnimatedText } from './components/animated-text';
import { Button } from './components/button';
import { Partners } from './components/partners';
import { StartItem } from './components/start-item';

export default function Home() {
  const t = useTranslations();

  return (
    <main>
      <section
        id="home"
        className="animated-appear scroll-mt-[120px] bg-background2 px-4 py-14 max-lg:scroll-mt-[80px] max-lg:py-8 dark:bg-[linear-gradient(180deg,#101010_0%,#2b2b2b_100%)]"
      >
        <div className="space-y-8 max-lg:space-y-5">
          <div className="flex flex-col gap-y-5 lg:gap-y-2">
            <h2 className="text-center font-cormorant text-[20px] leading-[100%] font-bold tracking-[16%] text-red max-lg:text-[16px] dark:text-foreground">
              <AnimatedText text={t('title')} />
            </h2>
            <h1 className="text-center font-cormorant text-[56px] max-lg:text-[40px] max-lg:leading-[32px]">
              {t('description')}
            </h1>
            <div className="leading-[100% text-center font-light tracking-[2%]">
              <AnimatedText text={t('underDescription')} variant="secondary" />
            </div>
          </div>

          <ul className="mx-auto mt-8 flex min-h-[70px] w-full max-w-[1024px] items-center justify-between gap-y-4 bg-background4 px-8 py-4 max-lg:max-w-[328px] max-lg:flex-col max-lg:items-start max-lg:p-4">
            <StartItem title={t('introSectionList.1')} />
            <StartItem title={t('introSectionList.2')} />
            <StartItem title={t('introSectionList.3')} />
          </ul>

          <Button href="#contacts" className="mx-auto">
            {t('priceButton')}
          </Button>
        </div>
      </section>

      <ServicesSection />

      <section
        id="services"
        className="z-10 scroll-mt-[120px] overflow-hidden bg-background2 max-lg:scroll-mt-[80px] sm:hidden dark:bg-[#2b2b2b]"
      >
        <ul className="flex flex-col">
          <ServiceItem
            title={
              <>
                <AnimatedText text={t('services.groupedCargo.title')} />
              </>
            }
            paragraph={t('services.groupedCargo.description')}
            button={t('connectButton')}
            image="/images/back-1.webp"
            classNameTextBlock="sm:w-[480px]"
            className="z-60"
          />
          <ServiceItem
            classNameAlign="text-end items-end max-sm:text-start max-sm:items-start"
            title={
              <>
                <AnimatedText text={t('services.storage.title')} />
              </>
            }
            paragraph={t('services.storage.description')}
            button={t('connectButton')}
            image="/images/back-2.webp"
            classNameTextBlock="sm:w-[344px]"
            className="z-50"
          />
          <ServiceItem
            classNameAlign="text-start items-start"
            title={
              <>
                <AnimatedText text={t('services.roadTransport.title')} />
              </>
            }
            paragraph={t('services.roadTransport.description')}
            button={t('connectButton')}
            image="/images/back-3.webp"
            classNameTextBlock="sm:w-[480px]"
            className="z-40"
          />
          <ServiceItem
            classNameAlign="text-end items-end max-sm:text-start max-sm:items-start"
            title={
              <>
                <AnimatedText text={t('services.seaRailAir.title')} />
              </>
            }
            paragraph={t('services.seaRailAir.description')}
            button={t('connectButton')}
            image="/images/back-4.webp"
            classNameTextBlock="sm:w-[448px]"
            className="z-30"
          />
          <ServiceItem
            classNameAlign="text-start items-start"
            title={<AnimatedText text={t('services.customs.title')} />}
            paragraph={t('services.customs.description')}
            button={t('connectButton')}
            image="/images/back-5.webp"
            classNameTextBlock="sm:w-[480px] "
            className="z-20"
          />
          <ServiceItem
            classNameAlign="text-end items-end max-sm:text-start max-sm:items-start"
            title={
              <>
                <AnimatedText text={t('services.consulting.title')} />
              </>
            }
            paragraph={t('services.consulting.description')}
            button={t('connectButton')}
            image="/images/back-6.webp"
            classNameTextBlock="sm:w-[434px]"
            className="z-10"
          />
        </ul>
      </section>

      <section
        id="about"
        className="sm:animated-appear scroll-mt-[120px] bg-background1 px-4 py-14 max-lg:scroll-mt-[80px] max-lg:py-8"
      >
        <div className="mx-auto flex w-full max-w-[1264px] flex-col gap-6 max-sm:max-w-[328px]">
          <div className="flex items-center gap-6">
            <svg width="4" height="47" viewBox="0 0 4 47" fill="none">
              <rect width="4" height="47" fill="#8F1B1E" />
            </svg>

            <h3 className="font-cormorant text-[40px] leading-[32px] max-lg:text-[32px]">
              <AnimatedText text={t('advantages.title')} />
            </h3>
          </div>
          <div className="relative">
            <svg
              width="120"
              height="142"
              viewBox="0 0 120 142"
              fill="none"
              className="absolute right-0 h-[300px] w-[120px] shrink-0 text-background1 max-sm:hidden"
            >
              <rect
                y="-79"
                width="120"
                height="300"
                fill="url(#paint0_linear_8002_1302)"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_8002_1302"
                  x1="120"
                  y1="71"
                  x2="0"
                  y2="71"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="currentcolor" />
                  <stop offset="1" stopColor="currentcolor" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            <ul className="max-sm:no-scrollbar flex gap-5 max-sm:flex-col max-sm:gap-6 sm:overflow-scroll sm:overflow-x-scroll sm:pb-10">
              <AdvantagesItem
                title={t('advantages.list.1.title')}
                paragraph={t('advantages.list.1.description')}
                className="animated-appear"
              />
              <AdvantagesItem
                className="animated-appear"
                title={t('advantages.list.2.title')}
                paragraph={t('advantages.list.2.description')}
              />
              <AdvantagesItem
                className="animated-appear"
                title={t('advantages.list.3.title')}
                paragraph={t('advantages.list.3.description')}
              />
              <AdvantagesItem
                className="animated-appear"
                title={t('advantages.list.4.title')}
                paragraph={t('advantages.list.4.description')}
              />
              <AdvantagesItem
                className="animated-appear"
                title={t('advantages.list.5.title')}
                paragraph={t('advantages.list.5.description')}
              />
              <AdvantagesItem
                className="animated-appear"
                title={t('advantages.list.6.title')}
                paragraph={t('advantages.list.6.description')}
                line={false}
              />
            </ul>
          </div>

          <Button href="#contacts" className="mx-auto">
            {t('connectButton')}
          </Button>
        </div>
      </section>

      <section className="bg-background2 px-4 py-14 max-lg:py-8">
        <div className="mx-auto flex w-full max-w-[1024px] flex-col gap-6">
          <h3 className="text-center font-cormorant text-[40px] leading-[100%] max-lg:text-[32px]">
            <AnimatedText text={t('workflow.title')} />
          </h3>
          <Works />
          <Button href="#contacts" className="mx-auto">
            {t('calculatePriceButton')}
          </Button>
        </div>
      </section>

      <section className="bg-background2 px-4 py-14 max-lg:py-8">
        <div className="mx-auto flex w-full max-w-[1188px] items-center justify-between gap-16 max-lg:flex-col">
          <Image
            className="animFromBottom shrink-0 object-cover"
            src="/images/worker.png"
            width={500}
            height={400}
            loading="lazy"
            decoding="async"
            alt="workers"
          />
          <div className="flex flex-col gap-8">
            <div className="space-y-4">
              <h3 className="font-cormorant text-[20px] font-bold tracking-[16%] not-dark:text-red">
                <AnimatedText text={t('title')} />
              </h3>
              <h2 className="font-cormorant text-[40px] leading-[32px] font-medium">
                <AnimatedText text={t('about.subtitle')} />
              </h2>
              <div className="font-light tracking-[2%]">
                <AnimatedText
                  variant="secondary"
                  stagger={0.01}
                  text={t('about.description')}
                />
              </div>
            </div>
            <div className="min-h-[160px] bg-background4 max-[420px]:w-full max-lg:mx-auto lg:mx-auto">
              <ul className="flex gap-6 px-6 py-4 font-light tracking-[2%] max-[420px]:flex-col max-lg:justify-center">
                <li className="max-w-[176px] space-y-3">
                  <strong className="font-cormorant text-[32px] font-bold not-dark:text-red">
                    <AnimatedText text={'7+'} />
                  </strong>
                  <div className="leading-[140%] font-light">
                    <AnimatedText
                      variant="secondary"
                      stagger={0.01}
                      text={t('about.experience')}
                    />
                  </div>
                </li>
                <li className="max-w-[176px] space-y-3">
                  <strong className="font-cormorant text-[32px] font-bold not-dark:text-red">
                    <AnimatedText text={'60+'} />
                  </strong>
                  <div className="leading-[140%] font-light">
                    <AnimatedText
                      variant="secondary"
                      stagger={0.01}
                      text={t('about.coverage')}
                    />
                  </div>
                </li>
                <li className="max-w-[176px] space-y-3">
                  <strong className="font-cormorant text-[32px] font-bold not-dark:text-red">
                    <AnimatedText text={' 400+'} />
                  </strong>
                  <div className="leading-[140%] font-light">
                    <AnimatedText
                      variant="secondary"
                      stagger={0.01}
                      text={t('about.clients')}
                    />
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Button href="#contacts" className="mx-auto mt-5">
          {t('becomePartners')}
        </Button>
      </section>

      <section
        id="reviews"
        className="animated-appear scroll-mt-[120px] bg-background2 px-4 py-14 max-lg:scroll-mt-[80px] max-lg:py-8 dark:bg-background1"
      >
        <div className="mx-auto flex w-full max-w-[1264px] flex-col gap-8">
          <h3 className="text-center font-cormorant text-[40px] leading-[32px] font-medium">
            <AnimatedText text={t('ourClients')} />
          </h3>
          <div className="text-center font-light tracking-[2%]">
            <AnimatedText
              variant="secondary"
              stagger={0.01}
              text={t('clients.description')}
            />
          </div>

          <Partners />

          <Button href="#contacts" className="mx-auto">
            {t('becomePartners')}
          </Button>
        </div>
      </section>

      <section
        id="contacts"
        className="animated-appear min-h-[496px] scroll-mt-[120px] px-4 py-12 max-lg:scroll-mt-[80px] max-lg:py-8 dark:bg-[linear-gradient(180deg,#101010_0%,#2b2b2b_100%)]"
      >
        <div className="mx-auto flex max-w-[1188px] justify-between gap-8 max-[921px]:flex-col sm:items-center">
          <div className="flex flex-col gap-10">
            <h2 className="font-cormorant text-[40px] leading-[32px] font-medium max-sm:text-[32px] max-sm:leading-[26px]">
              <AnimatedText text={t('contacts.title')} variant="secondary" />
            </h2>
            <ul className="space-y-5">
              <li className="animated-appear flex gap-4">
                <svg
                  className="shrink-0 text-red dark:text-foreground"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.0004 16.9201V19.9201C22.0016 20.1986 21.9445 20.4743 21.8329 20.7294C21.7214 20.9846 21.5577 21.2137 21.3525 21.402C21.1473 21.5902 20.905 21.7336 20.6412 21.8228C20.3773 21.912 20.0978 21.9452 19.8204 21.9201C16.7433 21.5857 13.7874 20.5342 11.1904 18.8501C8.77425 17.3148 6.72576 15.2663 5.19042 12.8501C3.5004 10.2413 2.44866 7.27109 2.12042 4.1801C2.09543 3.90356 2.1283 3.62486 2.21692 3.36172C2.30555 3.09859 2.44799 2.85679 2.63519 2.65172C2.82238 2.44665 3.05023 2.28281 3.30421 2.17062C3.5582 2.05843 3.83276 2.00036 4.11042 2.0001H7.11042C7.59573 1.99532 8.06621 2.16718 8.43418 2.48363C8.80215 2.80008 9.0425 3.23954 9.11042 3.7201C9.23704 4.68016 9.47187 5.62282 9.81042 6.5301C9.94497 6.88802 9.97408 7.27701 9.89433 7.65098C9.81457 8.02494 9.62928 8.36821 9.36042 8.6401L8.09042 9.9101C9.51398 12.4136 11.5869 14.4865 14.0904 15.9101L15.3604 14.6401C15.6323 14.3712 15.9756 14.1859 16.3495 14.1062C16.7235 14.0264 17.1125 14.0556 17.4704 14.1901C18.3777 14.5286 19.3204 14.7635 20.2804 14.8901C20.7662 14.9586 21.2098 15.2033 21.527 15.5776C21.8441 15.9519 22.0126 16.4297 22.0004 16.9201Z"
                    stroke="currentcolor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <Link
                  href="tel:+38(067) 777-77-77"
                  className="text-[18px] font-light tracking-[2%]"
                >
                  <AnimatedText
                    text={t('contacts.phone1')}
                    variant="secondary"
                  />
                </Link>
              </li>
              <li className="animated-appear flex gap-4">
                <svg
                  className="shrink-0 text-red dark:text-foreground"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z"
                    stroke="currentcolor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 6L12 13L2 6"
                    stroke="currentcolor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <Link
                  href="tel:+38(096) 666-77-66"
                  className="text-[18px] font-light tracking-[2%]"
                >
                  <AnimatedText
                    text={t('contacts.phone2')}
                    variant="secondary"
                  />
                </Link>
              </li>
            </ul>
            <svg
              className="animated-appear"
              width="216"
              height="24"
              viewBox="0 0 216 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_78_1062)">
                <path
                  d="M23.9983 2.58567C23.998 1.15992 22.8379 0 21.4121 0L2.58591 0.000984375C1.16002 0.00126563 0 1.16138 0 2.58708V21.414C0 22.8399 1.16006 24 2.586 24H10.1173H13.8829H21.4143C22.103 24 22.7518 23.7304 23.2412 23.241C23.7306 22.7514 24.0001 22.1026 24 21.414L23.9983 2.58567ZM10.8204 22.5938V14.2594C10.8204 13.8711 10.5056 13.5563 10.1173 13.5563H7.80778V11.1968H10.1173C10.5056 11.1968 10.8204 10.882 10.8204 10.4937V7.48125C10.8204 5.79253 12.1943 4.41867 13.8829 4.41867H16.1923V6.77813H13.8829C13.4946 6.77813 13.1798 7.09294 13.1798 7.48125V10.4938C13.1798 10.8821 13.4946 11.1969 13.8829 11.1969H16.0378L15.5659 13.5563H13.8829C13.4946 13.5563 13.1798 13.8711 13.1798 14.2594V22.5938H10.8204ZM22.2468 22.2466C22.023 22.4705 21.7273 22.5938 21.4143 22.5938H14.586V14.9625H16.1423C16.4775 14.9625 16.7661 14.7259 16.8318 14.3973L17.5849 10.6316C17.6262 10.425 17.5727 10.2108 17.4392 10.0479C17.3056 9.885 17.1061 9.79059 16.8954 9.79059H14.586V8.18438H16.8954C17.2838 8.18438 17.5986 7.86956 17.5986 7.48125V3.71555C17.5986 3.32723 17.2838 3.01242 16.8954 3.01242H13.8829C11.4188 3.01242 9.41419 5.01713 9.41419 7.48125V9.79064H7.10466C6.71634 9.79064 6.40153 10.1055 6.40153 10.4938V14.2594C6.40153 14.6477 6.71634 14.9625 7.10466 14.9625H9.41419V22.5938H2.586C1.93547 22.5938 1.40625 22.0645 1.40625 21.414V2.58708C1.40625 1.93664 1.93556 1.40737 2.58605 1.40723L21.4122 1.40625C22.0626 1.40625 22.5919 1.93542 22.592 2.58586L22.5938 21.4142C22.5938 21.7272 22.4706 22.0228 22.2468 22.2466Z"
                  fill="currentcolor"
                />
              </g>
              <g clipPath="url(#clip1_78_1062)">
                <path
                  d="M60.0004 6.0249C56.7058 6.0249 54.0254 8.70522 54.0254 11.9998C54.0254 15.2943 56.7058 17.9747 60.0004 17.9747C63.2951 17.9747 65.9754 15.2943 65.9754 11.9998C65.9754 8.70522 63.2951 6.0249 60.0004 6.0249ZM60.0004 16.5684C57.4812 16.5684 55.4316 14.5189 55.4316 11.9998C55.4316 9.48062 57.4812 7.43115 60.0004 7.43115C62.5197 7.43115 64.5692 9.48062 64.5692 11.9998C64.5692 14.5189 62.5197 16.5684 60.0004 16.5684Z"
                  fill="currentcolor"
                />
                <path
                  d="M65.6484 0H54.3516C50.8493 0 48 2.8493 48 6.35156V17.6484C48 21.1507 50.8493 24 54.3516 24H65.6484C69.1507 24 72 21.1507 72 17.6484V6.35156C72 2.8493 69.1507 0 65.6484 0ZM70.5938 17.6484C70.5938 20.3753 68.3753 22.5938 65.6484 22.5938H54.3516C51.6247 22.5938 49.4062 20.3753 49.4062 17.6484V6.35156C49.4062 3.6247 51.6247 1.40625 54.3516 1.40625H65.6484C68.3753 1.40625 70.5938 3.6247 70.5938 6.35156V17.6484Z"
                  fill="currentcolor"
                />
                <path
                  d="M66.6836 4.61279C66.4984 4.61279 66.3175 4.68779 66.1867 4.81904C66.0555 4.94982 65.9805 5.13076 65.9805 5.31592C65.9805 5.50107 66.0555 5.68248 66.1867 5.81326C66.3175 5.94404 66.4984 6.01904 66.6836 6.01904C66.8688 6.01904 67.0502 5.94404 67.1809 5.81326C67.3117 5.68248 67.3867 5.50107 67.3867 5.31592C67.3867 5.13123 67.3117 4.94982 67.1809 4.81904C67.0502 4.68779 66.8687 4.61279 66.6836 4.61279Z"
                  fill="currentcolor"
                />
              </g>
              <g clipPath="url(#clip2_78_1062)">
                <path
                  d="M116.478 3.41671C114.212 1.2194 111.201 0.00927734 108 0.00927734C104.799 0.00927734 101.788 1.21936 99.5224 3.41671C97.251 5.6197 96 8.55032 96 11.6687C96 14.985 97.4454 18.126 99.9773 20.3386V22.2485C99.9773 23.2578 100.644 23.9903 101.562 23.9903C101.831 23.9903 102.106 23.9279 102.381 23.8047L104.541 22.8356C105.66 23.1626 106.823 23.3282 108 23.3282C111.201 23.3282 114.212 22.1181 116.478 19.9208C118.749 17.7178 120 14.7872 120 11.6687C120 8.55032 118.749 5.6197 116.478 3.41671ZM108 21.9219C106.875 21.9219 105.767 21.7517 104.706 21.4159C104.542 21.3639 104.364 21.3741 104.206 21.4447L101.805 22.5216C101.69 22.5732 101.609 22.584 101.562 22.584C101.518 22.584 101.384 22.584 101.384 22.2485V20.0135C101.384 19.8037 101.29 19.6049 101.128 19.4714C98.7628 17.5179 97.4062 14.674 97.4062 11.6687C97.4062 6.01514 102.159 1.41553 108 1.41553C113.841 1.41553 118.594 6.01514 118.594 11.6687C118.594 17.3224 113.841 21.9219 108 21.9219Z"
                  fill="currentcolor"
                />
                <path
                  d="M114.583 7.50977C114.139 7.50977 113.601 7.76655 112.839 8.34241L110.034 10.4621L107.459 8.54866C107.017 8.21955 106.498 8.04564 105.96 8.04564C105.109 8.04564 104.323 8.48495 103.86 9.22089L101.363 13.1829C100.257 14.9373 100.329 15.574 100.545 15.9655C100.71 16.2651 101.024 16.4439 101.385 16.4439C101.83 16.4439 102.368 16.1871 103.13 15.6112L105.935 13.4916L108.51 15.4051C108.952 15.7341 109.471 15.908 110.009 15.908H110.009C110.86 15.908 111.645 15.4687 112.109 14.7328L114.606 10.7709C115.712 9.01642 115.64 8.37967 115.424 7.98817C115.259 7.68859 114.945 7.50977 114.583 7.50977ZM113.416 10.0211L110.92 13.9831C110.712 14.3127 110.38 14.5018 110.009 14.5018C109.775 14.5018 109.547 14.4239 109.348 14.2765L106.351 12.0486C106.101 11.8623 105.757 11.8637 105.508 12.052L102.282 14.4893C102.247 14.516 102.213 14.5414 102.18 14.5656C102.276 14.3877 102.398 14.1781 102.552 13.9327L105.049 9.97066C105.257 9.64099 105.589 9.45194 105.96 9.45194C106.194 9.45194 106.422 9.52984 106.62 9.67731L109.618 11.9052C109.868 12.0915 110.212 12.0902 110.461 11.9019L113.686 9.46441C113.722 9.43773 113.756 9.41228 113.789 9.38814C113.693 9.56598 113.571 9.77561 113.416 10.0211Z"
                  fill="currentcolor"
                />
              </g>
              <g clipPath="url(#clip3_78_1062)">
                <path
                  d="M167.633 2.5802C167.34 2.22056 166.9 2.02246 166.394 2.02246C166.122 2.02246 165.833 2.07956 165.536 2.19211L145.217 9.89067C144.136 10.3001 143.991 10.9164 144 11.2473C144.01 11.5765 144.188 12.1791 145.276 12.5269L149.585 14.1061L151.856 19.3046C152.084 20.0235 152.561 20.5279 153.17 20.6915C153.311 20.7293 153.454 20.7478 153.598 20.7478C154.093 20.7478 154.599 20.5301 155.036 20.1195L156.918 18.3517L161.509 21.5116C161.922 21.8171 162.372 21.9785 162.811 21.9784C163.701 21.9784 164.411 21.3266 164.62 20.3179L167.943 4.24564C168.079 3.5851 167.969 2.99365 167.633 2.5802ZM151.013 13.8621L156.877 10.7175L152.79 14.4662C152.645 14.5997 152.564 14.7877 152.564 14.9836C152.563 14.9909 152.562 14.9979 152.562 15.0051L152.548 17.3758L151.013 13.8621ZM154.073 19.0945C154.03 19.1352 153.987 19.171 153.944 19.2022L153.961 16.3164L155.732 17.5358L154.073 19.0945ZM166.566 3.96086L163.243 20.0331C163.209 20.1952 163.1 20.5721 162.811 20.5721C162.675 20.5721 162.508 20.5026 162.339 20.3762C162.331 20.3708 162.324 20.3655 162.316 20.3604L157.255 16.8768C157.254 16.8763 157.254 16.8758 157.253 16.8754L154.392 14.9057L161.951 7.97192C162.212 7.73233 162.254 7.3358 162.049 7.04676C161.844 6.75771 161.455 6.66659 161.143 6.83408L150.055 12.7804L145.745 11.2013C145.742 11.2001 145.739 11.199 145.736 11.1978L166.034 3.50719C166.205 3.44236 166.324 3.42876 166.394 3.42876C166.429 3.42876 166.513 3.43261 166.542 3.46823C166.579 3.51384 166.626 3.66896 166.566 3.96086Z"
                  fill="currentcolor"
                />
              </g>
              <g clipPath="url(#clip4_78_1062)">
                <path
                  d="M212.485 3.51469C210.219 1.24819 207.205 0 204 0C204 0 204 0 204 0C200.795 0 197.781 1.24833 195.515 3.51469C193.248 5.78119 192 8.79464 192 12C192 14.0404 192.519 16.0459 193.504 17.8196L192.026 23.1075C191.958 23.352 192.026 23.6145 192.206 23.794C192.386 23.9735 192.648 24.0423 192.893 23.974L198.181 22.4956C199.954 23.4807 201.959 24 204 24C207.205 24 210.219 22.7518 212.485 20.4853C214.752 18.2188 216 15.2053 216 12C216 8.79459 214.752 5.78119 212.485 3.51469ZM204 22.5938C202.109 22.5937 200.252 22.0888 198.631 21.1335C198.522 21.0692 198.399 21.0362 198.274 21.0362C198.211 21.0362 198.147 21.0448 198.085 21.0622L193.717 22.2834L194.938 17.9151C194.989 17.7309 194.964 17.5337 194.866 17.3689C193.911 15.7476 193.406 13.8911 193.406 12C193.406 9.17025 194.508 6.50995 196.509 4.50905C198.51 2.50814 201.17 1.40625 204 1.40625C209.841 1.40625 214.594 6.15858 214.594 12C214.594 17.8414 209.841 22.5938 204 22.5938Z"
                  fill="currentcolor"
                />
                <path
                  d="M209.18 12.8993C208.75 12.4694 208.177 12.2327 207.566 12.2327C206.955 12.2327 206.382 12.4694 205.952 12.8992L205.626 13.2252C205.546 13.3055 205.438 13.3498 205.322 13.3498C205.206 13.3498 205.098 13.3055 205.018 13.225L202.774 10.981C202.693 10.9006 202.649 10.7925 202.649 10.6767C202.649 10.5609 202.693 10.4529 202.773 10.3726L203.099 10.0466C203.989 9.15674 203.989 7.70886 203.099 6.81904L202.447 6.16677C202.018 5.73707 201.444 5.50049 200.834 5.50049C200.223 5.50049 199.65 5.73711 199.22 6.16696L198.734 6.65324C197.706 7.68116 197.333 9.21191 197.683 10.9636C198.013 12.6119 198.955 14.2806 200.336 15.6622C202.077 17.4029 204.294 18.4422 206.267 18.4423H206.268C207.511 18.4423 208.575 18.0353 209.345 17.2652L209.832 16.7789C210.721 15.8891 210.721 14.4411 209.832 13.5512L209.18 12.8993ZM208.837 15.7846L208.351 16.2708C207.85 16.7715 207.13 17.0361 206.268 17.0361H206.268C204.659 17.036 202.814 16.1507 201.331 14.6679C200.143 13.4804 199.338 12.067 199.062 10.6879C198.807 9.41207 199.043 8.33239 199.728 7.6476L200.214 7.16136C200.378 6.99721 200.598 6.90678 200.834 6.90678C201.069 6.90678 201.289 6.99721 201.453 7.16127L202.105 7.81339C202.447 8.15497 202.447 8.71068 202.105 9.05221L201.779 9.37822C201.433 9.72416 201.243 10.1854 201.243 10.6769C201.243 11.1684 201.433 11.6296 201.779 11.9755L204.023 14.2194C204.369 14.5656 204.831 14.7561 205.322 14.7561C205.813 14.7561 206.275 14.5656 206.621 14.2197L206.947 13.8937C207.111 13.7295 207.331 13.6391 207.566 13.6391C207.801 13.6391 208.021 13.7295 208.185 13.8937L208.837 14.5457C209.179 14.8872 209.179 15.443 208.837 15.7846Z"
                  fill="currentcolor"
                />
              </g>
              <defs>
                <clipPath id="clip0_78_1062">
                  <rect width="24" height="24" fill="white" />
                </clipPath>
                <clipPath id="clip1_78_1062">
                  <rect
                    width="24"
                    height="24"
                    fill="white"
                    transform="translate(48)"
                  />
                </clipPath>
                <clipPath id="clip2_78_1062">
                  <rect
                    width="24"
                    height="24"
                    fill="white"
                    transform="translate(96)"
                  />
                </clipPath>
                <clipPath id="clip3_78_1062">
                  <rect
                    width="24"
                    height="24"
                    fill="white"
                    transform="translate(144)"
                  />
                </clipPath>
                <clipPath id="clip4_78_1062">
                  <rect
                    width="24"
                    height="24"
                    fill="white"
                    transform="translate(192)"
                  />
                </clipPath>
              </defs>
            </svg>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <img
              className="animFromBottom"
              src="/images/workers.png"
              width={600}
              height={400}
              loading="lazy"
              decoding="async"
              alt="workers"
              style={{ display: 'block' }}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
