import Sidebar from "../../components/Sidebar"

export default function Medicamentos(){

return(

<div className="flex">

<Sidebar/>

<div className="p-10 flex-1">

<h1 className="text-3xl mb-6">Medicamentos</h1>

<table className="w-full border">

<thead>
<tr>
<th>Nome</th>
<th>Fabricante</th>
<th>Composição</th>
</tr>
</thead>

<tbody>

<tr>
<td>Dorflex</td>
<td>NeoQuimica</td>
<td>Dipirona + Cafeína</td>
</tr>

<tr>
<td>Dipirona</td>
<td>EMS</td>
<td>Dipirona Sódica</td>
</tr>

</tbody>

</table>

</div>

</div>

)
}