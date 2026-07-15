import React from "react";
import { Link } from "react-router-dom";
import { MdVideoStable } from "react-icons/md";
import {
  Footer,
  FooterBrand,
  FooterCopyright,
  FooterDivider,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
  FooterTitle,
} from "flowbite-react";
import { BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";

export function PageFooter() {
  return (
    <Footer
      container
      className="rounded-none shadow-none border-t border-gray-200 bg-slate-50/80 dark:bg-slate-950/80 dark:border-slate-900 transition-colors duration-300"
    >
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid w-full justify-between sm:flex sm:justify-between md:flex md:grid-cols-1 gap-6">
          <div className="mb-4 sm:mb-0">
            <Link to="/" className="flex items-center gap-2">
              <span className="self-center whitespace-nowrap text-xl font-bold flex items-center text-gray-900 dark:text-white">
                <MdVideoStable className=" text-3xl" />
                <p className=" font-brand text-xl">DevFlix</p>
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6">
            <div>
              <FooterTitle
                title="about"
                className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-slate-400"
              />
              <FooterLinkGroup
                col
                className="text-gray-600 dark:text-slate-400 text-sm gap-2"
              >
                <FooterLink href="#">Our Channel</FooterLink>
                <FooterLink href="#">Tailwind CSS</FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle
                title="Follow us"
                className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-slate-400"
              />
              <FooterLinkGroup
                col
                className="text-gray-600 dark:text-slate-400 text-sm gap-2"
              >
                <FooterLink href="#">Github</FooterLink>
                <FooterLink href="#">Discord</FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle
                title="Legal"
                className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-slate-400"
              />
              <FooterLinkGroup
                col
                className="text-gray-600 dark:text-slate-400 text-sm gap-2"
              >
                <FooterLink href="#">Privacy Policy</FooterLink>
                <FooterLink href="#">Terms &amp; Conditions</FooterLink>
              </FooterLinkGroup>
            </div>
          </div>
        </div>

        <FooterDivider className="border-gray-200 dark:border-slate-900 my-6" />

        <div className="w-full sm:flex sm:items-center sm:justify-between gap-4">
          <FooterCopyright
            href="#"
            by="DevFlix™"
            year={new Date().getFullYear()}
            className="text-gray-500 dark:text-slate-500"
          />
          <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
            <FooterIcon
              href="#"
              icon={BsFacebook}
              className="text-gray-500 hover:text-sky-600 dark:text-slate-500 dark:hover:text-sky-600 transition-colors"
            />
            <FooterIcon
              href="#"
              icon={BsInstagram}
              className="text-gray-500 hover:text-pink-600 dark:text-slate-500 dark:hover:text-pink-400 transition-colors"
            />
            <FooterIcon
              href="#"
              icon={BsTwitter}
              className="text-gray-500 hover:text-sky-500 dark:text-slate-500 dark:hover:text-sky-400 transition-colors"
            />
            <FooterIcon
              href="#"
              icon={BsGithub}
              className="text-gray-500 hover:text-gray-900 dark:text-slate-500 dark:hover:text-white transition-colors"
            />
          </div>
        </div>
      </div>
    </Footer>
  );
}
