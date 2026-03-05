import Sidebar from "../../components/Sidebar"

export default function Medicos(){

return(

<div className="flex">

<Sidebar/>

<div className="p-10 flex-1">

<h1 className="text-3xl mb-6">Médicos</h1>

<table className="w-full border">

<thead>
<tr>
<th>Nome</th>
<th>CRM</th>
</tr>
</thead>

<tbody>

<tr>
<td>Dr João</td>
<td>12345</td>
</tr>

<tr>
<td>Dra Maria</td>
<td>99887</td>
</tr>

</tbody>

</table>

</div>

</div>

)
}