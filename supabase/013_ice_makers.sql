-- 013: the "Ice makers" category, and the Porodo Sphere Ice Maker in it.
-- Run once in Supabase > SQL Editor (or ask Claude to run it, after you say yes).
-- 1. Allow the new category on products (the old rule only allowed the first 8 categories).
-- 2. Add the Porodo Sphere Ice Maker, hidden: KWD 85.000, cost KWD 67.500, 19 in stock.
-- 3. Discount codes (like KAFEI10) don't apply to it.
-- Safe to run twice: it skips what is already there.

alter table products drop constraint if exists products_cat_check;
alter table products add constraint products_cat_check check (cat in (
  'espresso-machines', 'pourover-machines', 'beans', 'pourover-accessories', 'espresso-accessories',
  'cups', 'tumblers', 'grinders', 'ice-makers'));

insert into products (id, cat, sub, brand, name_en, name_ar, kind_en, kind_ar, what_en, what_ar, desc_en, desc_ar, facts, price_fils, cost_fils, img, fit, visible, sort, colors) values
('porodo-sphere-ice-maker', 'ice-makers', null, 'Porodo',
 'Porodo Sphere Ice Maker', $$بورودو ماكينة الثلج الكروي$$,
 'Sphere ice maker', $$ماكينة ثلج كروي$$,
 'Round ice spheres for your iced coffee, four at a time.', $$كرات ثلج دائرية لقهوتك الباردة، أربع كرات كل مرة.$$,
 'Fill the tank and press start: it makes four ice spheres about every 40 minutes, up to 160 a day. It cleans itself, and you can fill it by hand or connect it to a water line.',
 $$عبّ الخزان واضغط تشغيل: يسوي أربع كرات ثلج تقريبًا كل 40 دقيقة، لين 160 كرة باليوم. ينظف نفسه، وتقدر تعبّيه بيدك أو توصله بخط الماي.$$,
 $$[["Per cycle","كل دورة","4 ice spheres, about 40 minutes","4 كرات ثلج، تقريبًا 40 دقيقة"],["Per day","باليوم","Up to 160 spheres (about 10 kg)","لين 160 كرة (تقريبًا 10 كغ)"],["Water tank","خزان الماي","1.6 L","1.6 لتر"],["Ice basket","سلة الثلج","Holds 3 kg","تشيل 3 كغ"],["Cleaning","التنظيف","Automatic self-cleaning","تنظيف ذاتي تلقائي"],["Colour","اللون","Black","أسود"]]$$::jsonb,
 85000, 67500, 'img/porodo-sphere-ice-maker.webp', 'contain', false, 50, '[]'::jsonb)
on conflict (id) do nothing;

insert into stock (product_id, units, low_at, updated_at) values ('porodo-sphere-ice-maker', 19, 2, now())
on conflict (product_id) do nothing;

insert into shop_settings (key, value, updated_at) values ('no_codes', '{"products":["porodo-sphere-ice-maker"]}'::jsonb, now())
on conflict (key) do update set value = jsonb_build_object('products',
  (select coalesce(jsonb_agg(distinct x), '[]'::jsonb) from jsonb_array_elements_text(coalesce(shop_settings.value->'products', '[]'::jsonb) || '["porodo-sphere-ice-maker"]'::jsonb) as x)),
  updated_at = now();
