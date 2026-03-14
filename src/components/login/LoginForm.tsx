"use client";

import { loginAction, loginState, loginValidationError } from "@/utils/LoginActions";
import { Lock, Mail } from "lucide-react";
import Image from "next/image";
import { useActionState, useEffect } from "react";
import LoadingBtn from "../ui/LoadingBtn";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();

  const initialState: loginState = {
    message: '',
    error: {} as loginValidationError,
    status: null,
    formData: new FormData()
  }
  const [state, formAction, pending] = useActionState(loginAction, initialState)

  useEffect(() => {
    if (state.status?.toString().startsWith("2") && !pending) {
      toast.success(state.message)
      router.replace("/")
    }
    if ((state.status?.toString().startsWith("4") || state.status?.toString().startsWith("5")) && !pending) {
      toast.error(state.message)
    }
  }, [state.status, state.message, pending, router])

  return (
    <section className="min-h-screen flex md:flex-row flex-col">
      <div className="relative bg-[linear-gradient(61deg,#2D62ED,#0043D9)] grow flex justify-center">
        <Image
          src="/platform.png"
          priority
          width={458.5}
          height={458.5}
          alt="platform image"
          className="mt-[32.5px] object-contain"
        />
        <div className="absolute left-1/2 top-1/2 -translate-1/2">
          <h2 className="leading-6.25 top-53.5 text-white text-[21px] font-bold tracking-normal text-center">
            One Platform For Managing all
          </h2>
          <span className="uppercase text-white text-[30px] font-medium tracking-[-1.5px] leading-[36.5px] text-center whitespace-nowrap">
            Manufacturing Aspects
          </span>
        </div>
      </div>
      <div className=" md:w-118 xl:w-128.5 bg-white flex flex-col items-center justify-between md:mt-30 mt-10">
        <div className="flex gap-[14.5px] items-center mb-15 md:mb-0">
          <Image
            src={"/factoryIcon.png"}
            alt="logo image for login"
            width={20}
            height={15}
            priority
          />
          <h1 className="text-[19px] tracking-normal leading-[22.5px] text-primary font-semibold">
            MES
          </h1>
        </div>
        <div>
          <form className="mb-10 md:mb-[97.5px] " action={formAction}>
            <div className="flex flex-col gap-2.5">
              <div>
                <div className="relative flex gap-[6.5px] w-75 ">
                  <Mail className="absolute top-1/2 left-3.5 -translate-y-1/2 w-4.5 h-3.25 " />
                  <input
                    type="email"
                    name="email"
                    placeholder="elka@qq.com"
                    className="rounded-[35px] border border-[#B2BEC3] focus:border-primary outline-0 text-label-black tracking-[0.8px] leading-[10.5px] text-[9px] w-full py-2.5 px-3 ps-8.5 "
                    defaultValue={state.formData.get("email") as string}
                  />
                </div>
                <span className="text-red-500 text-xs block -mt-px font-medium w-75">{state.error.email}</span>
              </div>

              <div>
                <div className="relative flex gap-[6.5px] w-75 ">
                  <Lock className="absolute top-1/2 left-3.5 -translate-y-1/2 w-4.5 h-3.25 " />
                  <input
                    type="password"
                    name="password"
                    placeholder="PASSWORD"
                    className="rounded-[35px] border border-[#B2BEC3] focus:border-primary outline-0 text-label-black tracking-[0.8px] leading-[10.5px] text-[9px] w-full py-2.5 px-3 ps-8.5 "
                    defaultValue={state.formData.get("password") as string}
                  />
                </div>
                <span className="text-red-500 text-xs block -mt-px font-medium w-75">{state.error.password}</span>
              </div>
            </div>
            <button type="submit" disabled={pending} className={`
              rounded-[35px] bg-primary border border-primary text-white py-[9.5px] w-75 cursor-pointer hover:opacity-95 mt-5 uppercase font-medium
              ${pending ? "bg-primary/70 cursor-not-allowed" : ""}
              `}>
              {pending ? <LoadingBtn /> : "Login"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LoginForm;
