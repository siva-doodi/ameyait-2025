"use client";

import { Lightbulb, Wrench, Target, Rocket } from "lucide-react";
import Text from "../common/Text";
import RoundButton from "../common/RoundButton";

export default function AiServiceSection() {
  return (
    <section className="flex flex-col lg:flex-row md:justify-center items-center gap-12 lg:gap-20 px-6 lg:px-24 py-20 bg-white">

                {/* Text Content */}
                <div className="lg:w-1/2 md:text-center lg:text-left">
                    <Text variant="h2">What We Do</Text>
                    <Text variant="p" className="mb-4">At Ameya IT Solutions, we turn business challenges into opportunities using innovative technology. We specialize in developing custom software, implementing modern web solutions, and creating intelligent automation systems that streamline operations and drive growth.</Text>
                </div>

                {/* Service Cards */}
                <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="flex  justify-center gap-4 p-6 h-[180px] border border-gray-200 rounded-sm hover:shadow-lg transition">
                        <div className="flex-shrink-0 rounded-full bg-[#608BC1] w-12 h-12 flex justify-center items-center text-white text-lg">
                            <Lightbulb size={28} />
                        </div>
                        <div>
                            <h5 className="text-lg font-semibold text-gray-800 mb-1">
                                Creative Ideas
                            </h5>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Transform raw data into actionable insights.
                            </p>
                        </div>
                    </div>
                    <div className="flex  justify-center gap-4 p-6 h-[210px] border border-gray-200 rounded-sm  hover:shadow-lg transition">
                        <div className="flex-shrink-0 rounded-full bg-[#b72960] w-12 h-12 flex justify-center items-center text-white text-lg">
                            <Wrench size={28} />
                        </div>
                        <div>
                            <Text variant="h5">Innovative Tools</Text>
                            <Text variant="p">
                                Build scalable, high-performance software tailored to your business needs.
                            </Text>
                        </div>
                    </div>
                    <div className="flex  justify-center gap-4 p-6 h-[180px] border border-gray-200 rounded-sm hover:shadow-lg transition">
                        <div className="flex-shrink-0 rounded-full bg-[#608BC1] w-12 h-12 flex justify-center items-center text-white text-lg">
                            <Target size={28} />
                        </div>
                        <div>
                            <h5 className="text-lg font-semibold text-gray-800 mb-1">
                                Goal
                            </h5>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Transform raw data into actionable insights.
                            </p>
                        </div>
                    </div>
                    <div className="flex  justify-center gap-4 p-6 h-[210px] border border-gray-200 rounded-sm  hover:shadow-lg transition">
                        <div className="flex-shrink-0 rounded-full bg-[#b72960] w-12 h-12 flex justify-center items-center text-white text-lg">

                            <Rocket size={28} />
                        </div>
                        <div>
                            <h5 className="text-lg font-semibold text-gray-800 mb-1">
                                Performance Optmized
                            </h5>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Build scalable, high-performance software tailored to your business needs.
                            </p>
                        </div>
                    </div>

                </div>

            </section>
  );
}
