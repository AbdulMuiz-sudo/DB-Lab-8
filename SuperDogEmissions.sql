-- -- Create database
-- CREATE DATABASE SuperDogCarbonDB;
-- GO

-- USE SuperDogCarbonDB;
-- GO

-- -- 1. Organization
-- CREATE TABLE Organization (
--     organization_id INT PRIMARY KEY IDENTITY(1,1),
--     organization_name VARCHAR(255) NOT NULL,
--     industry_type VARCHAR(100)
-- );

-- -- 2. Site
-- CREATE TABLE Site (
--     site_id INT PRIMARY KEY IDENTITY(1,1),
--     organization_id INT NOT NULL,
--     site_name VARCHAR(255) NOT NULL,
--     location VARCHAR(255),
--     FOREIGN KEY (organization_id) REFERENCES Organization(organization_id)
-- );

-- -- 3. Supplier
-- CREATE TABLE Supplier (
--     supplier_id INT PRIMARY KEY IDENTITY(1,1),
--     supplier_name VARCHAR(255) NOT NULL,
--     region VARCHAR(100)
-- );

-- -- 4. Emission_Scope
-- CREATE TABLE Emission_Scope (
--     scope_id INT PRIMARY KEY IDENTITY(1,1),
--     scope_type VARCHAR(50) NOT NULL CHECK (scope_type IN ('Scope 1', 'Scope 2', 'Scope 3')),
--     description TEXT
-- );

-- -- 5. Emission_Source
-- CREATE TABLE Emission_Source (
--     source_id INT PRIMARY KEY IDENTITY(1,1),
--     source_type VARCHAR(100) NOT NULL,
--     unit_of_measure VARCHAR(50),
--     default_emission_factor DECIMAL(10, 4)
-- );

-- -- 6. Emission_Record
-- CREATE TABLE Emission_Record (
--     record_id INT PRIMARY KEY IDENTITY(1,1),
--     site_id INT NOT NULL,
--     supplier_id INT NOT NULL,
--     scope_id INT NOT NULL,
--     source_id INT NOT NULL,
--     record_date DATE NOT NULL,
--     quantity_used DECIMAL(12, 2) NOT NULL,
--     emission_factor DECIMAL(10, 4) NOT NULL,
--     calculated_emission AS (quantity_used * emission_factor) PERSISTED,
--     FOREIGN KEY (site_id) REFERENCES Site(site_id),
--     FOREIGN KEY (supplier_id) REFERENCES Supplier(supplier_id),
--     FOREIGN KEY (scope_id) REFERENCES Emission_Scope(scope_id),
--     FOREIGN KEY (source_id) REFERENCES Emission_Source(source_id)
-- );

-- -- 7. Emission_Target (optional for planning/strategy)
-- CREATE TABLE Emission_Target (
--     target_id INT PRIMARY KEY IDENTITY(1,1),
--     organization_id INT NOT NULL,
--     scope_id INT NOT NULL,
--     year INT NOT NULL,
--     emission_limit DECIMAL(12, 2) NOT NULL,
--     FOREIGN KEY (organization_id) REFERENCES Organization(organization_id),
--     FOREIGN KEY (scope_id) REFERENCES Emission_Scope(scope_id)
-- );

-- USE SuperDogCarbonDB;
-- GO

-- -- 1. Insert into Organization
-- INSERT INTO Organization (organization_name, industry_type)
-- VALUES 
-- ('EcoCorp Ltd.', 'Manufacturing'),
-- ('GreenWare Inc.', 'Software'),
-- ('UrbanPower Co.', 'Energy'),
-- ('CleanFoods Ltd.', 'Food Processing'),
-- ('TransportMax', 'Logistics'),
-- ('SkyHigh Airlines', 'Aviation'),
-- ('SmartHome Solutions', 'Electronics'),
-- ('BuildBright', 'Construction'),
-- ('TreeLine Apparel', 'Fashion'),
-- ('AquaFlow Utilities', 'Water Management');

-- -- 2. Insert into Site
-- INSERT INTO Site (organization_id, site_name, location)
-- VALUES
-- (1, 'EcoCorp HQ', 'New York'),
-- (1, 'EcoCorp Plant A', 'New Jersey'),
-- (2, 'GreenWare Hub', 'San Francisco'),
-- (3, 'UrbanPower Plant 1', 'Texas'),
-- (4, 'CleanFoods Factory', 'Chicago'),
-- (5, 'TransportMax Warehouse', 'Detroit'),
-- (6, 'SkyHigh Terminal', 'Atlanta'),
-- (7, 'SmartHome Factory', 'Seattle'),
-- (8, 'BuildBright Site A', 'Houston'),
-- (9, 'TreeLine Studio', 'Los Angeles');

-- -- 3. Insert into Supplier
-- INSERT INTO Supplier (supplier_name, region)
-- VALUES
-- ('PowerGrid Inc.', 'North America'),
-- ('BioFuel Systems', 'Europe'),
-- ('ClearEnergy', 'Asia'),
-- ('FreshWater Corp.', 'North America'),
-- ('GreenTransport Ltd.', 'Europe'),
-- ('RecyclePro', 'North America'),
-- ('SolarPeak', 'Asia'),
-- ('CarbonNeutral Freight', 'South America'),
-- ('EcoDeliveries', 'Africa'),
-- ('WindFlow Partners', 'Oceania');

-- -- 4. Insert into Emission_Scope
-- INSERT INTO Emission_Scope (scope_type, description)
-- VALUES
-- ('Scope 1', 'Direct emissions from owned or controlled sources'),
-- ('Scope 2', 'Indirect emissions from the generation of purchased electricity'),
-- ('Scope 3', 'Other indirect emissions such as those from supply chains');

-- -- 5. Insert into Emission_Source
-- INSERT INTO Emission_Source (source_type, unit_of_measure, default_emission_factor)
-- VALUES
-- ('Diesel Fuel', 'liters', 2.68),
-- ('Electricity', 'kWh', 0.5),
-- ('Natural Gas', 'cubic meters', 1.9),
-- ('Air Travel', 'passenger-km', 0.18),
-- ('Freight Shipping', 'ton-km', 0.1),
-- ('Office Equipment', 'unit', 12.5),
-- ('Refrigerant Leak', 'kg', 1430),
-- ('Food Waste', 'kg', 4.0),
-- ('Employee Commute', 'km', 0.12),
-- ('Water Usage', 'cubic meters', 0.5);

-- -- 6. Insert into Emission_Record
-- INSERT INTO Emission_Record (site_id, supplier_id, scope_id, source_id, record_date, quantity_used, emission_factor)
-- VALUES
-- (1, 1, 2, 2, '2024-01-15', 10000, 0.5),
-- (2, 2, 1, 1, '2024-01-20', 5000, 2.68),
-- (3, 3, 3, 9, '2024-02-01', 2000, 0.12),
-- (4, 4, 2, 2, '2024-02-10', 8000, 0.5),
-- (5, 5, 3, 5, '2024-03-05', 12000, 0.1),
-- (6, 6, 1, 4, '2024-03-10', 1500, 0.18),
-- (7, 7, 1, 3, '2024-03-20', 3000, 1.9),
-- (8, 8, 3, 6, '2024-04-01', 100, 12.5),
-- (8, 8, 3, 7, '2024-04-01', 100, 12.5),
-- (8, 8, 3, 8, '2024-04-01', 100, 12.5),
-- (9, 9, 3, 8, '2024-04-10', 2500, 4.0),
-- (10, 10, 1, 7, '2024-04-15', 50, 1430);

-- -- 7. Insert into Emission_Target
-- INSERT INTO Emission_Target (organization_id, scope_id, year, emission_limit)
-- VALUES
-- (1, 1, 2025, 25000),
-- (2, 2, 2025, 15000),
-- (3, 3, 2025, 10000),
-- (4, 1, 2025, 5000),
-- (5, 3, 2025, 12000),
-- (6, 1, 2025, 8000),
-- (7, 2, 2025, 6000),
-- (8, 3, 2025, 10000),
-- (9, 2, 2025, 9000),
-- (10, 1, 2025, 3000);


SELECT * from Organization;
SELECT * from Site;
SELECT * from Supplier;
SELECT * from Emission_Scope;
SELECT * from Emission_Source;
SELECT * from Emission_Record;
SELECT * from Emission_Target;


--q1
--select s.site_name, o.organization_name, select(sum(er.calculated_emission)) as total_emissions
--from Organization o, Site s, Emission_Record er

select
    (select site_name from Site s where er.site_id = s.site_id) as site_name,
    (select organization_name from Organization o where o.organization_id = (select organization_id from Site s where s.site_id = er.site_id)) as organization_name,
    sum(er.calculated_emission) as total_emssions
from Emission_Record er
group by er.site_id
ORDER BY total_emssions desc;


--q2
with YearlyEmissions as (
    select 
        o.organization_name,
        es.scope_type,
        year(er.record_date) as emission_year,
        sum(er.calculated_emission) as yearly_total_emission
    from Emission_Record er
    join Site s on er.site_id = s.site_id
    join Organization o on s.organization_id = o.organization_id
    join Emission_Scope es on er.scope_id = es.scope_id
    group by o.organization_name, es.scope_type, year(er.record_date)
)
select 
    organization_name,
    scope_type,
    emission_year,
    yearly_total_emission,
    sum(yearly_total_emission) over (
        partition by organization_name, scope_type 
        order by emission_year
    ) as cumulative_total_emission
from YearlyEmissions
order by organization_name, scope_type, emission_year;


--q3
with ActualEmissions as (
    select 
        s.organization_id,
        er.scope_id,
        year(er.record_date) as emission_year,
        sum(er.calculated_emission) as actual_emission
    from Emission_Record er
    join Site s on er.site_id = s.site_id
    group by s.organization_id, er.scope_id, year(er.record_date)
)
select 
    o.organization_name,
    t.year,
    es.scope_type,
    t.emission_limit,
    ae.actual_emission,
    case 
        when ae.actual_emission > t.emission_limit then 'Exceeded'
        else 'Within Limit' 
    end as status
from Emission_Target t
join ActualEmissions ae 
    on t.organization_id = ae.organization_id 
    and t.scope_id = ae.scope_id 
    and t.year = ae.emission_year
join Organization o on t.organization_id = o.organization_id
join Emission_Scope es on t.scope_id = es.scope_id
where ae.actual_emission > t.emission_limit;

--q4
with DistinctSources as (
    select distinct 
        s.site_name, 
        es.source_type
    from Site s
    join Emission_Record er on s.site_id = er.site_id
    join Emission_Source es on er.source_id = es.source_id
)
select 
    site_name,
    string_agg(source_type, ', ') as emission_sources_used
from DistinctSources
group by site_name
order by site_name;

--q5
select 
    er.record_id,
    s.site_name,
    er.record_date,
    er.calculated_emission,
    lag(er.calculated_emission) over (
        partition by er.site_id 
        order by er.record_date
    ) as previous_emission,
    (er.calculated_emission - lag(er.calculated_emission) over (
        partition by er.site_id 
        order by er.record_date
    )) as emission_difference
from Emission_Record er
join Site s on er.site_id = s.site_id
order by s.site_name, er.record_date;

--q6
select distinct
    s.site_name,
    first_value(er.calculated_emission) over (
        partition by er.site_id 
        order by er.record_date asc
    ) as first_emission_recorded,
    first_value(er.record_date) over (
        partition by er.site_id 
        order by er.record_date asc
    ) as first_record_date
from Emission_Record er
join Site s on er.site_id = s.site_id
order by s.site_name;

--q7
-- Pie chart data: total emissions by source for the previous month
select
    es.source_type,
    sum(er.calculated_emission) as total_emission
from Emission_Record er
join Emission_Source es on er.source_id = es.source_id
join Site s on er.site_id = s.site_id
where er.record_date >= dateadd(month, datediff(month, 0, getdate()) - 1, 0)
  and er.record_date < dateadd(month, datediff(month, 0, getdate()), 0)
  -- optional filter for a single organization
  -- and s.organization_id = @organizationId
group by es.source_type
order by total_emission desc;