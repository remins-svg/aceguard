import React, { useState, useEffect } from 'react';
import { SERVICES } from '../constants';
import { OrderForm, PaymentMethod } from '../types';
import { CreditCard, Smartphone, CheckCircle } from 'lucide-react';

interface PaymentFormProps {
  selectedServiceId: string;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ selectedServiceId }) => {
  const [formData, setFormData] = useState<OrderForm>({
    name: '',
    company: '',
    phone: '',
    email: '',
    serviceId: selectedServiceId || SERVICES[0].id,
    date: '',
    requirements: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CARD);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (selectedServiceId) {
      setFormData(prev => ({ ...prev, serviceId: selectedServiceId }));
    }
  }, [selectedServiceId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Mock API Call / Payment Processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      // Reset after showing success
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          name: '',
          company: '',
          phone: '',
          email: '',
          serviceId: SERVICES[0].id,
          date: '',
          requirements: '',
        });
      }, 5000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <section id="payment" className="py-24 bg-navy-900 scroll-mt-24">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <div className="bg-navy-900 p-12 rounded-sm border border-gold-500/30 shadow-2xl animate-fade-in-up">
            <CheckCircle className="w-20 h-20 text-gold-500 mx-auto mb-6" />
            <h3 className="text-[33px] font-bold text-white mb-4">신청이 완료되었습니다</h3>
            <p className="text-gray-300 text-[21px] mb-8">
              담당자가 확인 후 10분 이내로 기재해주신 연락처로 연락드리겠습니다.<br />
              감사합니다.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="px-8 py-3 bg-navy-950 text-white border border-gray-700 hover:border-gold-500 transition-colors text-[21px]"
            >
              추가 신청하기
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="payment" className="py-24 bg-navy-900 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Form Side */}
          <div className="lg:w-2/3">
            <div className="mb-8">
              <h2 className="text-gold-500 text-[19px] font-bold tracking-[0.3em] uppercase mb-3">Order & Payment</h2>
              <h3 className="text-[33px] font-serif font-bold text-white">서비스 신청 및 결제</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[19px] font-medium text-gray-400 mb-2">신청 서비스</label>
                  <select
                    name="serviceId"
                    value={formData.serviceId}
                    onChange={handleChange}
                    className="w-full bg-navy-950 border border-gray-700 rounded-sm p-4 text-[19px] text-white focus:border-gold-500 focus:outline-none transition-colors"
                  >
                    {SERVICES.map(s => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[19px] font-medium text-gray-400 mb-2">희망 일정</label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-navy-950 border border-gray-700 rounded-sm p-4 text-[19px] text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[19px] font-medium text-gray-400 mb-2">신청자 성함</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="홍길동"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-navy-950 border border-gray-700 rounded-sm p-4 text-[19px] text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[19px] font-medium text-gray-400 mb-2">연락처</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="010-0000-0000"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-navy-950 border border-gray-700 rounded-sm p-4 text-[19px] text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[19px] font-medium text-gray-400 mb-2">회사명 (선택)</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="법인명"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-navy-950 border border-gray-700 rounded-sm p-4 text-[19px] text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[19px] font-medium text-gray-400 mb-2">이메일</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-navy-950 border border-gray-700 rounded-sm p-4 text-[19px] text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[19px] font-medium text-gray-400 mb-2">추가 요청사항</label>
                <textarea
                  name="requirements"
                  rows={4}
                  placeholder="보안 등급, 인원, 복장 규정 등 특이사항을 적어주세요."
                  value={formData.requirements}
                  onChange={handleChange}
                  className="w-full bg-navy-950 border border-gray-700 rounded-sm p-4 text-[19px] text-white focus:border-gold-500 focus:outline-none transition-colors"
                ></textarea>
              </div>

              {/* Payment Methods */}
              <div className="pt-6 border-t border-gray-800">
                <label className="block text-[19px] font-medium text-gray-400 mb-4">결제 수단 선택</label>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod(PaymentMethod.CARD)}
                    className={`p-4 rounded-sm border flex flex-col items-center justify-center gap-2 transition-all ${
                      paymentMethod === PaymentMethod.CARD 
                      ? 'bg-gold-600/20 border-gold-500 text-gold-500' 
                      : 'bg-navy-950 border-gray-700 text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    <CreditCard className="w-6 h-6" />
                    <span className="text-[19px] font-bold">신용카드</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod(PaymentMethod.TRANSFER)}
                    className={`p-4 rounded-sm border flex flex-col items-center justify-center gap-2 transition-all ${
                      paymentMethod === PaymentMethod.TRANSFER 
                      ? 'bg-gold-600/20 border-gold-500 text-gold-500' 
                      : 'bg-navy-950 border-gray-700 text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    <Smartphone className="w-6 h-6" />
                    <span className="text-[19px] font-bold">계좌이체</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod(PaymentMethod.VIRTUAL_ACCOUNT)}
                    className={`p-4 rounded-sm border flex flex-col items-center justify-center gap-2 transition-all ${
                      paymentMethod === PaymentMethod.VIRTUAL_ACCOUNT 
                      ? 'bg-gold-600/20 border-gold-500 text-gold-500' 
                      : 'bg-navy-950 border-gray-700 text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    <span className="text-[23px] font-bold">₩</span>
                    <span className="text-[19px] font-bold">무통장입금</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-gold-600 hover:bg-gold-500 disabled:bg-gray-600 text-white text-[23px] font-bold rounded-sm shadow-lg shadow-gold-500/20 transition-all transform hover:-translate-y-1 mt-6"
              >
                {isProcessing ? '결제 처리중...' : '신청 및 결제하기'}
              </button>
            </form>
          </div>

          {/* Summary Side */}
          <div className="lg:w-1/3">
            <div className="bg-navy-900 p-8 sticky top-24 border border-white/10 shadow-xl">
              <h4 className="text-[27px] font-bold text-white mb-6">신청 내역 요약</h4>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-start pb-4 border-b border-gray-700">
                  <span className="text-gray-400 text-[19px]">서비스</span>
                  <span className="text-right text-white font-medium text-[19px]">
                    {SERVICES.find(s => s.id === formData.serviceId)?.title}
                  </span>
                </div>
                <div className="flex justify-between items-start pb-4 border-b border-gray-700">
                  <span className="text-gray-400 text-[19px]">기본 금액</span>
                  <span className="text-right text-white font-medium text-[19px]">
                    {SERVICES.find(s => s.id === formData.serviceId)?.price}
                  </span>
                </div>
                <div className="text-[17px] text-gray-500 leading-relaxed">
                  * 정확한 견적은 담당자가 내용을 확인 후, 옵션 및 인원에 따라 최종 확정하여 안내드립니다. <br/>
                  * 우선 예약금 결제 후 차액은 추후 정산됩니다.
                </div>
              </div>

              <div className="bg-navy-950 p-4 mb-6 rounded-sm border border-gray-800">
                <h5 className="font-bold text-gray-300 mb-2 text-[19px]">결제 예정 금액 (예약금)</h5>
                <div className="text-[33px] font-bold text-gold-500">100,000원</div>
              </div>

              <ul className="text-[17px] text-gray-400 space-y-2 list-disc list-inside">
                <li>SSL 보안 서버를 통해 안전하게 전송됩니다.</li>
                <li>서비스 3일 전 취소 시 100% 환불 가능합니다.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PaymentForm;