-- AFRICA SPECTACLE: country flag-map references and AU member coverage
-- Additive only: existing country identities and profile content are preserved.
begin;
alter table public.countries
  add column if not exists flag_map_url text,
  add column if not exists flag_map_source_url text;
insert into public.countries (code,name,slug,region_code,is_african,is_active,display_order)
values ('EH','Sahrawi Republic','sahrawi-republic','north',true,true,8)
on conflict (code) do update set
  name=excluded.name, slug=excluded.slug, region_code=excluded.region_code,
  is_african=true, is_active=true, display_order=excluded.display_order, updated_at=now();
insert into public.country_profiles (country_code,publication_status)
values ('EH','draft') on conflict (country_code) do nothing;
update public.countries as c
set flag_map_url=v.image_url, flag_map_source_url=v.source_url, updated_at=now()
from (values
('DZ','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Algeria.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Algeria.svg'),
('EG','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Egypt.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Egypt.svg'),
('LY','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Libya.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Libya.svg'),
('MR','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Mauritania.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Mauritania.svg'),
('MA','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Morocco%20(de%20facto).svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Morocco%20(de%20facto).svg'),
('SD','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Sudan.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Sudan.svg'),
('TN','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Tunisia.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Tunisia.svg'),
('EH','https://commons.wikimedia.org/wiki/Special:FilePath/Flag-map%20of%20Western%20Sahara%20-%20UN%20version.svg','https://commons.wikimedia.org/wiki/File:Flag-map%20of%20Western%20Sahara%20-%20UN%20version.svg'),
('BJ','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Benin.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Benin.svg'),
('BF','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Burkina%20Faso.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Burkina%20Faso.svg'),
('CV','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20of%20Cape%20Verde%20(Coat%20of%20arms%2C%20White)%20Map.svg','https://commons.wikimedia.org/wiki/File:Flag%20of%20Cape%20Verde%20(Coat%20of%20arms%2C%20White)%20Map.svg'),
('CI','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Ivory%20Coast.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Ivory%20Coast.svg'),
('GM','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20The%20Gambia.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20The%20Gambia.svg'),
('GH','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Ghana.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Ghana.svg'),
('GN','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Guinea.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Guinea.svg'),
('GW','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Guinea-Bissau.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Guinea-Bissau.svg'),
('LR','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Liberia.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Liberia.svg'),
('ML','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Mali.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Mali.svg'),
('NE','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Niger.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Niger.svg'),
('NG','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Nigeria.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Nigeria.svg'),
('SN','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Senegal.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Senegal.svg'),
('SL','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Sierra%20Leone.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Sierra%20Leone.svg'),
('TG','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Togo.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Togo.svg'),
('AO','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Angola.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Angola.svg'),
('CM','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Cameroon.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Cameroon.svg'),
('CF','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20the%20Central%20African%20Republic.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20the%20Central%20African%20Republic.svg'),
('TD','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Chad.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Chad.svg'),
('CG','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20the%20Republic%20of%20the%20Congo.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20the%20Republic%20of%20the%20Congo.svg'),
('CD','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20the%20Democratic%20Republic%20of%20the%20Congo.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20the%20Democratic%20Republic%20of%20the%20Congo.svg'),
('GQ','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Equatorial%20Guinea.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Equatorial%20Guinea.svg'),
('GA','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Gabon.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Gabon.svg'),
('ST','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20S%C3%A3o%20Tom%C3%A9%20and%20Pr%C3%ADncipe.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20S%C3%A3o%20Tom%C3%A9%20and%20Pr%C3%ADncipe.svg'),
('BI','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Burundi.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Burundi.svg'),
('KM','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20the%20Comoros.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20the%20Comoros.svg'),
('DJ','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Djibouti.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Djibouti.svg'),
('ER','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Eritrea.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Eritrea.svg'),
('ET','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Ethiopia.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Ethiopia.svg'),
('KE','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Kenya.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Kenya.svg'),
('MG','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Madagascar.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Madagascar.svg'),
('MW','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Malawi.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Malawi.svg'),
('MU','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Mauritius%20(all).svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Mauritius%20(all).svg'),
('MZ','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Mozambique.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Mozambique.svg'),
('RW','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Rwanda.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Rwanda.svg'),
('SC','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Seychelles.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Seychelles.svg'),
('SO','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Somalia.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Somalia.svg'),
('SS','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20South%20Sudan.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20South%20Sudan.svg'),
('TZ','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Tanzania.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Tanzania.svg'),
('UG','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Uganda.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Uganda.svg'),
('ZM','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Zambia.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Zambia.svg'),
('ZW','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Zimbabwe.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Zimbabwe.svg'),
('BW','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Botswana.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Botswana.svg'),
('SZ','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Eswatini.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Eswatini.svg'),
('LS','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Lesotho.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Lesotho.svg'),
('NA','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20Namibia.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20Namibia.svg'),
('ZA','https://commons.wikimedia.org/wiki/Special:FilePath/Flag%20map%20of%20South%20Africa.svg','https://commons.wikimedia.org/wiki/File:Flag%20map%20of%20South%20Africa.svg')
) as v(code,image_url,source_url)
where c.code=v.code and c.is_african=true;
commit;
