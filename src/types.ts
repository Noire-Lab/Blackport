'use client'
import en from '../locales/en.json';
import { LOCALE } from './const';

export type DictionaryType = typeof en;
export type Locale = (typeof LOCALE)[keyof typeof LOCALE];
