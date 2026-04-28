--q1
select 
    ca.CharacterID1, 
    ca.CharacterID2, 
    ca.AllianceType,
    (select count(*) from CharacterSuperpowers where CharacterID = ca.CharacterID1) +
    (select count(*) from CharacterSuperpowers where CharacterID = ca.CharacterID2) as TotalSuperpowersInAlliance
from CharacterAlliances ca;

--q2 
select 
    t.TeamName, 
    count(distinct a.CurrentHolderID) as ArtifactOwnerCount
from Teams t
join CharacterTeams ct on t.TeamID = ct.TeamID
join Artifacts a on ct.CharacterID = a.CurrentHolderID
group by t.TeamName
having count(distinct a.CurrentHolderID) > 1;

--q3
with PowerCounts as (
    select CharacterID, count(PowerID) as TotalPowers
    from CharacterSuperpowers
    group by CharacterID
)
select 
    c.CharacterName, 
    count(a.ArtifactID) as ArtifactsOwned,
    pc.TotalPowers
from Characters c
join Artifacts a on c.CharacterID = a.CurrentHolderID
join PowerCounts pc on c.CharacterID = pc.CharacterID
group by c.CharacterName, pc.TotalPowers
having count(a.ArtifactID) > 1 
   and pc.TotalPowers > (select avg(cast(TotalPowers as float)) from PowerCounts);