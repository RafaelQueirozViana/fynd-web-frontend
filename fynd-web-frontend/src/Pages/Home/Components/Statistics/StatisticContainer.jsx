import React from 'react'
import StatCard from './StatCard'
import "./statistics.css"
import useStatistics from '../../../../hooks/useStatistics'

export default function StatisticContainer() {
  const [statisticsData] = useStatistics();


  return (
    <div className='statistic-container'>
        <StatCard text="Objetos perdidos" value={statisticsData.aguardandoDono} labelText="Objetos perdidos"/>
        <StatCard text="Devolvidos aos donos" value={statisticsData.devolvidos} labelText="Objetos devolvidos no total"/>
        <StatCard text="Tempo médio" value={statisticsData.tempoMedioDias} labelText="Tempo médio de devolução"/>
    </div>
  )
}
