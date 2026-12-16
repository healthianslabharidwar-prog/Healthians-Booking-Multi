// Health packages shown on the website. Edit names, prices and test lists here.
// p = price, m = MRP (agar pehle se offer hai), o = offer label, c = tab/category
var BASE=["ESR Automated","Blood Glucose Fasting","Liver Function Test (LFT)","Thyroid Profile (T3, T4 & TSH Ultra-sensitive)","Complete Blood Count (CBC)","KFT with K","Lipid Profile"];
var PRE=BASE.concat(["Lipid Profile Advance","Iron Studies","HbA1c","Vitamin B12","Vitamin D Total (25-Hydroxy)"]);
var SUP=PRE.concat(["RA Test (Rheumatoid Arthritis Factor)","CRP (C-Reactive Protein)"]);
var EARLY=["ESR Automated","Malarial Antigen (Vivax & Falciparum)","SGOT/AST","SGPT/ALT","Typhi Dot IgM","Dengue NS1 Antigen Detection","Widal Profile","Complete Blood Count (CBC)"];
var EXT=EARLY.concat(["Dengue IgG & IgM","C-Reactive Protein (CRP)"]);
var GYM=["ESR Automated","Blood Glucose Fasting","IgE Total Antibody","Vitamin B12 Cyanocobalamin","Vitamin D Total (25-Hydroxy)","Lipid Profile Advance","Liver Function Test (LFT)","Thyroid Profile (T3, T4 & TSH Ultra-sensitive)","Iron Studies","HbA1c","Complete Blood Count (CBC)","KFT With K"];
var SR=["ANA by ELISA (Anti Nuclear Antibody) Screening, Serum","Blood Glucose Fasting","ESR Automated","RA Test (Rheumatoid Arthritis Factor, Quantitative)","Vitamin B12 Cyanocobalamin","Vitamin D Total (25-Hydroxy)","Complete Blood Count","HbA1c","Iron Studies","KFT With K","Lipid Profile Advance","Liver Function Test","Thyroid Profile Total (T3, T4 & TSH Ultra-sensitive)"];
var FH=["Free home collection"];
var PK=[
{id:"b",c:"Full Body",n:"Swasthya Mitra Basic",p:1000,k:"62 parameters",i:BASE},
{id:"a",c:"Full Body",n:"Swasthya Mitra Advance",p:1300,k:"68 parameters",i:BASE},
{id:"p",c:"Full Body",n:"Swasthya Mitra Premium",p:2100,k:"70 parameters",i:PRE},
{id:"s",c:"Full Body",n:"Swasthya Mitra Super",p:2300,k:"72 parameters",i:SUP},
{id:"sm",c:"Senior Citizen",n:"Senior Citizen Male Package",p:2100,m:3000,o:"30% Discount",k:"15 tests",x:FH,i:SR.concat(["HsCRP High Sensitivity","CRP","PSA Total, Prostate Specific Antigen (Prostate cancer marker)"])},
{id:"sf",c:"Senior Citizen",n:"Senior Citizen Female Package",p:2100,m:3000,o:"30% Discount",k:"14 tests",x:FH,i:SR.concat(["CA-125 (Ovarian cancer marker)"])},
{id:"fb",c:"Fever",n:"Fever Panel Basic",p:500,k:"8 tests",i:["Culture & Sensitivity, Aerobic Bacteria","Urine Routine & Microscopy","ESR Automated","Malarial Antigen","Vivax & Falciparum","SGOT/AST, SGPT/ALT","Typhi Dot IgM","Complete Blood Count"]},
{id:"fa",c:"Fever",n:"Fever Advance Panel",p:1100,k:"Fever panel",i:["ESR Automated","Malarial Antigen (Vivax & Falciparum)","SGOT/AST","SGPT/ALT","Typhi Dot IgM","Complete Blood Count (CBC)"]},
{id:"fe",c:"Fever",n:"Early Fever Package",p:1500,k:"Fever package",i:EARLY},
{id:"fx",c:"Fever",n:"Extended Fever-Dengue",p:2000,k:"Fever and dengue package",i:EXT},
{id:"fd",c:"Fever",n:"Advanced Fever-Dengue",p:2500,k:"Fever and dengue package",i:EXT},
{id:"h1",c:"Fever",n:"H1N1 Panel",k:"4 tests",x:["Report in 24 hours","Report via email / SMS","Home sample collection"],i:["Influenza A","H1N1 Influenza","H3N2 Influenza","Influenza B"]},
{id:"cp",c:"Heart",n:"Cardio Package",p:1449,m:2070,o:"30% OFF",k:"3 tests",i:["Troponin I (HS Quantitative): detects early heart muscle injury","HsCRP (High Sensitivity CRP): measures low-grade inflammation","NT-Pro BNP: assesses heart function and stress on the heart"]},
{id:"c3",c:"Heart",n:"Cardiac Health Check-up",p:1704,m:3445,o:"Up to 50% OFF",k:"3 tests",x:["Fasting not required"],i:["NT-Pro BNP","Troponin I (HS Quantitative)","CRP (C Reactive Protein) Quantitative, Serum"]},
{id:"d",c:"Diabetes",n:"Prime Care Diabetic Checkup",p:904,m:3929,o:"Up to 82% OFF",k:"71 parameters",x:FH,i:["Blood Glucose Fasting","Liver Function Test","Kidney Function Test Advance","HbA1c","Urine Routine & Microscopy Extended","Complete Blood Count","And many more"]},
{id:"c",c:"Cancer Screening",n:"Cancer Screening Package (Male)",p:1427,m:4757,o:"Save up to 70%",k:"5 tests",x:["Fasting not required","Males, age 35–99","Report in 3 days","Free home collection"],i:["AFP, Alpha Feto Protein (Liver cancer marker)","CA-19.9 (Pancreatic cancer marker)","CEA, Carcino Embryonic Antigen (Colorectal cancer marker)","PSA Free, Prostate Specific Antigen (Prostate cancer marker)","PSA Total, Prostate Specific Antigen (Prostate cancer marker)"]},
{id:"v",c:"Vitamins",n:"Swasthya Mitra Vitamin Package",p:3500,m:5000,o:"Special offer",k:"6 tests",i:["Vitamin A (Retinol)","Vitamin B Complex Profile (B1, B2, B3, B5, B6, B7, B9 & B12)","Vitamin C (Ascorbic Acid)","Vitamin D Total, 25 Hydroxy","Vitamin E (Tocopherol), LCMS","Vitamin K1"]},
{id:"v1",c:"Vitamins",n:"Vitamin B12 & D3 (1 Person)",p:830,m:1660,k:"2 tests",i:["Vitamin B12","Vitamin D3"]},
{id:"v2",c:"Vitamins",n:"Vitamin B12 & D3 (2 Persons)",p:1016,m:3320,k:"2 tests per person",i:["Vitamin B12","Vitamin D3"]},
{id:"gf",c:"Gym",n:"Gym Health Checkup (Female)",p:2300,k:"15 tests",i:GYM.concat(["FSH (Follicle Stimulating Hormone)","LH (Luteinizing Hormone)","Prolactin"])},
{id:"gm",c:"Gym",n:"Gym Health Checkup (Male)",p:2300,k:"13 tests",i:GYM.concat(["Testosterone Total"])},
{id:"al",c:"Allergy",n:"Comprehensive Allergy Package",p:5600,m:7000,o:"Special price",k:"15 profiles",x:["Home sample collection"],i:["IgE Total antibody","Allergy Drugs Profile","Allergy Pet Profile","Allergy Dust Mites Profile","Allergy Insects Profile","Allergy Grass Mix Profile","Allergy Moulds & Yeast Profile","Allergy Weed & Tree Profile","Allergy Non-Veg Food Profile","Allergy Veg-Food & Fruit Profile","Allergy Occupational Profile","Allergy Parasites Profile","Allergy Seed/Nuts/Legumes Profile","Allergy Dairy Products Profile","Allergy Spices Profile"]},
{id:"an",c:"Pregnancy",n:"RPL ANC Profile 1 Package",p:2000,k:"10 tests",x:["Same day report","Free wellness consultation","Free home sample collection"],i:["Anti HCV Antibody (Qualitative)","Blood Group Profile ABO & Rh Typing (Manual)","Complete Blood Count","ESR Automated","Hepatitis B Virus (HBV) HBsAg, Quantitative Surface Antigen","HIV 1 & 2 Antibodies","Random Blood Sugar","RPR","TSH Ultra-Sensitive"]}
];
