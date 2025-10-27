
import React, { useState, useCallback, Fragment } from 'react';
import { askExportAssistant } from '../services/geminiService';
import type { Product } from '../types';
import { ShippingMethod } from '../types';
import { CloseIcon, PlaneIcon, ShipIcon, SparklesIcon, SendIcon } from './IconComponents';

interface OrderModalProps {
  product: Product;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ product, onClose }) => {
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>(ShippingMethod.Sea);
  const [quantity, setQuantity] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ product: product.name, quantity, shippingMethod, name, company, email, country });
    setIsSubmitted(true);
  };

  const handleAiQuery = useCallback(async () => {
    if (!aiQuery.trim()) return;
    setIsAiLoading(true);
    setAiResponse('');
    try {
      const response = await askExportAssistant(aiQuery, product.name);
      setAiResponse(response);
    } catch (error) {
      console.error('Error querying AI assistant:', error);
      setAiResponse('Sorry, I am unable to answer at this moment. Please try again later.');
    } finally {
      setIsAiLoading(false);
    }
  }, [aiQuery, product.name]);

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="bg-stone-50 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row" onClick={(e) => e.stopPropagation()}>
        <div className="w-full md:w-2/5 relative">
          <img src={product.imageUrl} alt={product.name} className="h-64 md:h-full w-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <h2 className="text-3xl font-bold text-white">{product.name}</h2>
          </div>
          <button onClick={onClose} className="absolute top-4 right-4 text-white bg-black/30 rounded-full p-2 hover:bg-black/50 transition-colors">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        
        <div className="w-full md:w-3/5 p-6 md:p-8 flex flex-col">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <svg className="w-16 h-16 text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <h3 className="text-2xl font-bold text-green-800">Inquiry Sent!</h3>
              <p className="text-gray-600 mt-2">Thank you for your interest. Our export team will get back to you at {email} shortly.</p>
              <button onClick={onClose} className="mt-6 bg-green-700 text-white font-semibold py-2 px-6 rounded-lg hover:bg-green-800 transition-colors">Close</button>
            </div>
          ) : (
            <Fragment>
              <div className="flex-grow">
                <p className="text-gray-600 mb-6">{product.longDescription}</p>
                <form onSubmit={handleSubmit}>
                  <h3 className="text-xl font-semibold text-green-900 mb-4 border-b pb-2">Submit Export Inquiry</h3>
                  
                  {/* Shipping Method */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Shipping Method</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button type="button" onClick={() => setShippingMethod(ShippingMethod.Sea)} className={`flex items-center justify-center p-4 border rounded-lg transition-all ${shippingMethod === ShippingMethod.Sea ? 'bg-green-100 border-green-600 ring-2 ring-green-500' : 'bg-white border-gray-300 hover:border-green-400'}`}>
                        <ShipIcon className="h-6 w-6 mr-3 text-green-700" />
                        <span className="font-semibold text-green-900">{ShippingMethod.Sea}</span>
                      </button>
                      <button type="button" onClick={() => setShippingMethod(ShippingMethod.Air)} className={`flex items-center justify-center p-4 border rounded-lg transition-all ${shippingMethod === ShippingMethod.Air ? 'bg-green-100 border-green-600 ring-2 ring-green-500' : 'bg-white border-gray-300 hover:border-green-400'}`}>
                        <PlaneIcon className="h-6 w-6 mr-3 text-green-700" />
                        <span className="font-semibold text-green-900">{ShippingMethod.Air}</span>
                      </button>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="Quantity (Metric Tons)" required className="p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 w-full" />
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" required className="p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 w-full" />
                    <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company Name" required className="p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 w-full" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" required className="p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 w-full" />
                    <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Destination Country" required className="p-2 border border-gray-300 rounded-md sm:col-span-2 focus:ring-green-500 focus:border-green-500 w-full" />
                  </div>
                  <button type="submit" className="w-full bg-amber-500 text-green-900 font-bold py-3 px-4 rounded-lg hover:bg-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-300 transition-all">Submit Inquiry</button>
                </form>
              </div>

              {/* AI Assistant */}
              <div className="mt-6 pt-6 border-t">
                <h4 className="text-lg font-semibold text-green-900 flex items-center">
                  <SparklesIcon className="h-5 w-5 mr-2 text-amber-500" />
                  AI Export Assistant
                </h4>
                <p className="text-sm text-gray-500 mb-3">Ask anything about exporting {product.name}.</p>
                <div className="flex items-center gap-2">
                  <input type="text" value={aiQuery} onChange={(e) => setAiQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAiQuery()} placeholder="e.g., What are packaging options?" className="flex-grow p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500" />
                  <button onClick={handleAiQuery} disabled={isAiLoading} className="bg-green-700 text-white p-2 rounded-lg hover:bg-green-800 disabled:bg-gray-400">
                    <SendIcon className="h-5 w-5"/>
                  </button>
                </div>
                {isAiLoading && <div className="mt-3 text-sm text-gray-500 animate-pulse">Thinking...</div>}
                {aiResponse && <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-gray-700 whitespace-pre-wrap">{aiResponse}</div>}
              </div>
            </Fragment>
          )}
        </div>
      </div>
    </div>
  );
};
