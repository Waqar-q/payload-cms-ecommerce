'use client';

import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import Image from 'next/image';
import Link from 'next/link';
import { XMarkIcon, MinusIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

/**
 * Cart Drawer Component
 * 
 * Features:
 * - Slides from right
 * - List of cart items with qty controls
 * - Subtotal and proceed CTA
 * - Accessible with focus trap
 * 
 * Props:
 * - isOpen: boolean
 * - onClose: () => void
 * - cartItems: Array<{ id, product, variant?, quantity, price }>
 * - onUpdateQuantity: (itemId, newQty) => void
 * - onRemoveItem: (itemId) => void
 * - subtotal: number
 */

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  subtotal = 0,
}) {
  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="transition-opacity duration-slow"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-slow"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-bg-900/80 backdrop-blur-sm" />
        </Transition.Child>

        {/* Drawer Panel */}
        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition duration-slow"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition duration-slow"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col bg-surface-100 shadow-elevated">
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-surface-200">
                      <Dialog.Title className="text-xl font-bold text-text-100 uppercase tracking-wide">
                        Your Cart
                      </Dialog.Title>
                      <button
                        onClick={onClose}
                        className="p-2 text-muted-300 hover:text-text-100 transition-colors duration-fast"
                        aria-label="Close cart"
                      >
                        <XMarkIcon className="w-6 h-6" />
                      </button>
                    </div>

                    {/* Cart Items */}
                    <div className="flex-1 overflow-y-auto px-6 py-6">
                      {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full space-y-4">
                          <p className="text-muted-300 text-center">Your cart is empty</p>
                          <Link
                            href="/products"
                            onClick={onClose}
                            className="px-6 py-3 bg-primary-500 text-text-100 font-medium rounded-sm hover:bg-primary-600 transition-colors duration-fast"
                          >
                            Continue Shopping
                          </Link>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {cartItems.map((item) => (
                            <div key={item.id} className="flex space-x-4">
                              {/* Image */}
                              <div className="relative w-24 h-24 flex-shrink-0 bg-surface-200 rounded-sm overflow-hidden">
                                <Image
                                  src={item.product.images[0]?.image || '/placeholder.jpg'}
                                  alt={item.product.images[0]?.alt || item.product.title}
                                  fill
                                  sizes="96px"
                                  className="object-cover"
                                />
                              </div>

                              {/* Details */}
                              <div className="flex-1 flex flex-col justify-between">
                                <div>
                                  <h4 className="text-sm font-medium text-text-100 line-clamp-2">
                                    {item.product.title}
                                  </h4>
                                  {item.variant && (
                                    <p className="text-xs text-muted-300 mt-1">
                                      {item.variant.name}
                                    </p>
                                  )}
                                  <p className="text-sm font-bold text-text-100 mt-2">
                                    ${item.price.toFixed(2)}
                                  </p>
                                </div>

                                {/* Quantity Controls */}
                                <div className="flex items-center justify-between mt-3">
                                  <div className="flex items-center space-x-2 bg-surface-200 rounded-sm p-1">
                                    <button
                                      onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                      className="p-1 text-text-100 hover:text-primary-500 transition-colors duration-fast"
                                      aria-label="Decrease quantity"
                                    >
                                      <MinusIcon className="w-4 h-4" />
                                    </button>
                                    <span className="text-sm font-medium text-text-100 min-w-[2ch] text-center">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                      className="p-1 text-text-100 hover:text-primary-500 transition-colors duration-fast"
                                      aria-label="Increase quantity"
                                    >
                                      <PlusIcon className="w-4 h-4" />
                                    </button>
                                  </div>

                                  <button
                                    onClick={() => onRemoveItem(item.id)}
                                    className="p-1 text-muted-300 hover:text-error transition-colors duration-fast"
                                    aria-label={`Remove ${item.product.title}`}
                                  >
                                    <TrashIcon className="w-5 h-5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    {cartItems.length > 0 && (
                      <div className="border-t border-surface-200 px-6 py-6 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-base font-medium text-text-100">Subtotal</span>
                          <span className="text-xl font-bold text-text-100">
                            ${subtotal.toFixed(2)}
                          </span>
                        </div>
                        <Link
                          href="/checkout"
                          onClick={onClose}
                          className="block w-full py-3 bg-primary-500 text-text-100 text-center font-bold rounded-sm hover:bg-primary-600 hover:scale-[1.03] transition-all duration-fast shadow-card"
                        >
                          Proceed to Checkout
                        </Link>
                        <p className="text-xs text-muted-300 text-center">
                          Shipping calculated at checkout
                        </p>
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
