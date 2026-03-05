import Sidebar from "../../components/Sidebar"

export default function UBS(){

return(

<div className="flex">

<Sidebar/>

<div className="p-10 flex-1">

<h1 className="text-3xl mb-6">UBS</h1>

<table className="w-full border">

<thead>
<tr>
<th>Nome</th>
<th>Endereço</th>
</tr>
</thead>

<tbody>

<tr>
<td>UBS Central</td>
<td>Rua A</td>
</tr>

<tr>
<td>UBS Norte</td>
<td>Rua B</td>
</tr>

</tbody>

</table>

</div>

</div>

)
}