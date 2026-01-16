import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Calculator, Activity, ChevronDown } from 'lucide-react';
import Button from './ui/Button';

export default function DMICalculator() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        height: '',
        weight: '',
        age: '',
        gender: 'female',
        activity: 'sedentary'
    });
    const [result, setResult] = useState(null);

    const calculateBMI = () => {
        const heightM = parseFloat(formData.height) / 100;
        const weightKg = parseFloat(formData.weight);

        if (heightM > 0 && weightKg > 0) {
            const bmi = weightKg / (heightM * heightM);
            setResult(bmi.toFixed(2));
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const tableData = [
        { range: t('bmi.table.underweight'), status: t('bmi.table.status_underweight'), color: 'text-blue-300' },
        { range: t('bmi.table.healthy'), status: t('bmi.table.status_healthy'), color: 'text-green-300' },
        { range: t('bmi.table.overweight'), status: t('bmi.table.status_overweight'), color: 'text-orange-300' },
        { range: t('bmi.table.obese'), status: t('bmi.table.status_obese'), color: 'text-red-300' },
    ];

    return (
        <section className="py-24 bg-sage-900 relative overflow-hidden" id="bmi-calculator">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sage-800/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">

                    {/* Left Side: Table */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 flex flex-col h-full"
                    >
                        <div className="mb-6">
                            <h3 className="text-3xl font-bold text-white mb-2">{t('bmi.title')}</h3>
                            <div className="h-1 w-20 bg-sage-400 rounded-full" />
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/10 flex-grow">
                            <div className="overflow-x-auto">
                                <table className="w-full h-full min-w-[300px]">
                                    <thead>
                                        <tr className="bg-white/5 border-b border-white/5">
                                            <th className="py-5 px-6 text-left text-white font-bold whitespace-nowrap">{t('bmi.table.header_bmi')}</th>
                                            <th className="py-5 px-6 text-left text-white font-bold whitespace-nowrap">{t('bmi.table.header_status')}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {tableData.map((row, index) => (
                                            <tr key={index} className="hover:bg-white/5 transition-colors">
                                                <td className="py-5 px-6 text-sage-100 font-medium whitespace-nowrap">{row.range}</td>
                                                <td className={`py-5 px-6 font-bold ${row.color} whitespace-nowrap`}>{row.status}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-sage-400 italic">
                            {t('bmi.note')}
                        </p>
                    </motion.div>

                    {/* Right Side: Calculator Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="mb-6">
                            <h2 className="text-3xl font-bold text-white mb-2">{t('bmi.calculator_title')}</h2>
                            <div className="h-1 w-20 bg-sage-400 rounded-full" />
                        </div>

                        <p className="text-sage-100 mb-8 leading-relaxed text-sm opacity-90">
                            {t('bmi.description')}
                        </p>

                        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-sage-950/50 border border-sage-100">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                                {/* Height */}
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">{t('bmi.form.height')}</label>
                                    <input
                                        type="number"
                                        name="height"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all text-sage-900 font-medium"
                                        onChange={handleChange}
                                    />
                                </div>
                                {/* Weight */}
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">{t('bmi.form.weight')}</label>
                                    <input
                                        type="number"
                                        name="weight"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all text-sage-900 font-medium"
                                        onChange={handleChange}
                                    />
                                </div>
                                {/* Age */}
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">{t('bmi.form.age')}</label>
                                    <input
                                        type="number"
                                        name="age"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all text-sage-900 font-medium"
                                        onChange={handleChange}
                                    />
                                </div>
                                {/* Gender */}
                                <div className="space-y-2 relative">
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">{t('bmi.form.gender')}</label>
                                    <div className="relative">
                                        <select
                                            name="gender"
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all appearance-none text-sage-900 font-medium cursor-pointer"
                                            onChange={handleChange}
                                        >
                                            <option value="female">{t('bmi.form.gender_female')}</option>
                                            <option value="male">{t('bmi.form.gender_male')}</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                                    </div>
                                </div>
                            </div>

                            <div className="mb-8 relative space-y-2">
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">{t('bmi.form.activity')}</label>
                                <div className="relative">
                                    <select
                                        name="activity"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all appearance-none text-sage-900 font-medium cursor-pointer"
                                        onChange={handleChange}
                                    >
                                        <option value="sedentary">{t('bmi.form.activity_sedentary')}</option>
                                        <option value="light">{t('bmi.form.activity_light')}</option>
                                        <option value="moderate">{t('bmi.form.activity_moderate')}</option>
                                        <option value="active">{t('bmi.form.activity_active')}</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                                <Button onClick={calculateBMI} size="lg" className="w-full md:w-auto min-w-[140px] shadow-lg shadow-sage-200/50">
                                    {t('bmi.form.calculate')}
                                </Button>

                                <motion.div className="flex-1 flex justify-end">
                                    {result ? (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="bg-sage-600 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg shadow-sage-200"
                                        >
                                            <span className="opacity-80 text-sm font-normal mr-2">{t('bmi.form.result')}</span>
                                            {result}
                                        </motion.div>
                                    ) : (
                                        <div className="text-gray-300 font-medium text-sm">Let's calculate!</div>
                                    )}
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
