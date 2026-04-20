import React, { useMemo, useState } from 'react';
import { 
  Users, 
  School as SchoolIcon, 
  GraduationCap, 
  UserMinus,
  BarChart as BarChartIcon,
  TrendingUp
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { mockSchools, mockStudents } from '@/src/data/mockData';
import { motion, AnimatePresence } from 'motion/react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = useMemo(() => {
    const activeStudents = mockStudents.filter(s => s.status === 'Aprovado');
    const dismissed = mockStudents.filter(s => s.status === 'Desligado');
    const avgGrade = activeStudents.reduce((acc, s) => acc + s.grade, 0) / activeStudents.length;
    
    // Specifically show 7/56 as requested
    const totalCount = mockStudents.length;
    const dismissedCount = dismissed.length;
    const dismissalRate = (dismissedCount / totalCount) * 100;

    return {
      totalStudents: totalCount,
      activeCount: activeStudents.length,
      dismissedCount: dismissedCount,
      dismissalRate: dismissalRate.toFixed(1),
      avgGrade: avgGrade.toFixed(1),
      totalSchools: mockSchools.length,
      dismissalComparison: `${dismissedCount} de ${totalCount}`
    };
  }, []);

  const sortedSchools = useMemo(() => {
    return [...mockSchools].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const chartData = useMemo(() => {
    return sortedSchools.map(school => ({
      name: school.name,
      media: school.averageGrade
    }));
  }, [sortedSchools]);

  const getBrandLogo = (brandName: string) => {
    const domainMap: Record<string, string> = {
      'Elite': 'ensinoelite.com.br',
      'Antares': 'colegioantares.com.br',
      'Anglo Alante': 'angloalante.com.br',
      'Coleguium': 'coleguium.com.br',
      'Pensi': 'pensi.com.br',
      'Ábaco': 'colegioabaco.com.br',
      'pH': 'ph.com.br',
      'Sigma': 'sigmadf.com.br',
      'Nota 10': 'colegionota10.com.br',
      'Alfa': 'ensinoalfa.com.br',
      'Motivo': 'colegiomotivo.com.br',
      'Lato Sensu': 'colegiolatosensu.com.br',
      'Upaon-Açu': 'upaon.com.br',
      'CBV': 'colegiocbv.com.br'
    };
    
    const domain = domainMap[brandName] || 'gruposaltaedu.com';
    // Using www. for better compatibility with favicon services
    const finalDomain = domain.startsWith('www.') ? domain : `www.${domain}`;
    return `https://www.google.com/s2/favicons?domain=${finalDomain}&sz=128`;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col text-black font-sans">
      {/* Header */}
      <header className="bg-[#008785] sticky top-0 z-50 shadow-lg border-b-4 border-black/20">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center">
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded-lg shadow-inner overflow-hidden flex items-center justify-center w-14 h-14 border-2 border-black/30">
              <img 
                src="https://www.google.com/s2/favicons?domain=www.escoladediretores.com.br&sz=128" 
                alt="Logo Escola de Diretores" 
                className="h-full w-full object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://www.google.com/s2/favicons?domain=www.gruposaltaedu.com&sz=128';
                }}
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-black tracking-tighter uppercase text-white drop-shadow-md">
                Escola de Diretores 2025 - Report geral
              </h1>
              <span className="text-[10px] text-white/80 font-black uppercase tracking-[0.2em] -mt-1">
                Grupo Salta Educação
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-10 space-y-12">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <MetricCard 
            title="Média Geral de Notas" 
            value={stats.avgGrade} 
            icon={<GraduationCap className="w-6 h-6" />} 
            description="Média dos Alunos Aprovados"
            accentColor="#008785"
          />
          <MetricCard 
            title="Participantes Totais" 
            value={stats.totalStudents} 
            icon={<Users className="w-6 h-6" />} 
            description="Total de Diretores"
            accentColor="#008785"
          />
          <MetricCard 
            title="Diretores Aprovados" 
            value="100%" 
            icon={<TrendingUp className="w-6 h-6" />} 
            description="49 de 49 aprovados"
            accentColor="#008785"
          />
          <MetricCard 
            title="Diretores Desligados" 
            value={stats.dismissedCount} 
            icon={<UserMinus className="w-6 h-6" />} 
            description={`${stats.dismissalRate}% (${stats.dismissalComparison})`}
            accentColor="#c62828"
          />
          <MetricCard 
            title="Marcas Participantes" 
            value={stats.totalSchools} 
            icon={<SchoolIcon className="w-6 h-6" />} 
            description="Marcas Atendidas"
            accentColor="#008785"
          />
        </div>

        <Tabs defaultValue="overview" className="space-y-10" onValueChange={setActiveTab}>
          <div className="flex items-center justify-between border-b-2 border-black/10 pb-2">
            <TabsList className="bg-transparent h-auto p-0 gap-10">
              <TabsTrigger value="overview" className="rounded-none border-b-4 border-transparent data-[state=active]:border-[#008785] data-[state=active]:bg-transparent data-[state=active]:shadow-none text-black font-black uppercase text-sm tracking-widest pb-3 hover:text-[#008785] transition-colors">Visão Geral</TabsTrigger>
              <TabsTrigger value="students" className="rounded-none border-b-4 border-transparent data-[state=active]:border-[#008785] data-[state=active]:bg-transparent data-[state=active]:shadow-none text-black font-black uppercase text-sm tracking-widest pb-3 hover:text-[#008785] transition-colors">Boletim Individual</TabsTrigger>
            </TabsList>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <TabsContent value="overview" className="space-y-10 mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <Card className="border-2 border-black shadow-none rounded-none overflow-hidden">
                    <CardHeader className="border-b-2 border-black bg-slate-50">
                      <CardTitle className="text-sm font-black uppercase tracking-widest text-[#008785]">Diretores Desligados</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-slate-200 hover:bg-slate-200 border-b-2 border-black">
                            <TableHead className="py-3 pl-6 font-black text-black">DIRETOR</TableHead>
                            <TableHead className="py-3 pr-6 text-right font-black text-black">MARCA</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {mockStudents.filter(s => s.status === 'Desligado').map((student) => (
                            <TableRow key={student.id} className="border-b border-black/10 hover:bg-red-50/30">
                              <TableCell className="pl-6 font-black text-red-700 uppercase text-[12px] py-4">{student.name}</TableCell>
                              <TableCell className="pr-6 text-right font-black text-black text-[11px] uppercase">{student.school}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-black shadow-none rounded-none overflow-hidden h-full">
                    <CardHeader className="border-b-2 border-black bg-slate-50">
                      <CardTitle className="text-sm font-black uppercase tracking-widest text-[#008785]">taxa de desligamento</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 flex flex-col h-[calc(100%-60px)]">
                      <div className="p-8 flex-1 flex flex-col justify-center items-center text-center space-y-4">
                        <div className="text-6xl font-black text-black tracking-tighter">
                          {stats.dismissalRate}%
                        </div>
                        <div className="w-full h-4 bg-slate-100 border-2 border-black relative rounded-full overflow-hidden mt-4">
                          <div 
                            className="absolute top-0 left-0 h-full bg-red-600" 
                            style={{ width: `${stats.dismissalRate}%` }}
                          />
                        </div>
                        <p className="text-xs font-bold text-black mt-2">
                           {stats.dismissalComparison} participantes desligados
                        </p>
                      </div>
                      <div className="bg-slate-50 p-4 border-t-2 border-black text-center">
                        <span className="text-[10px] font-black uppercase tracking-tighter text-black/50">
                          Base total: {stats.totalStudents} participantes
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-2 border-black shadow-none rounded-none overflow-hidden">
                  <CardHeader className="border-b-2 border-black bg-slate-50">
                    <CardTitle className="text-sm font-black uppercase tracking-widest text-[#008785]">Resultado por Marca</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-slate-200 hover:bg-slate-200 border-b-2 border-black">
                          <TableHead className="py-4 pl-6 font-black text-black w-[45%]">MARCA PARTICIPANTE</TableHead>
                          <TableHead className="py-4 font-black text-black w-[25%] text-center">PARTICIPANTES</TableHead>
                          <TableHead className="py-4 pr-6 text-right font-black text-black w-[30%]">MÉDIA DE NOTAS</TableHead>
                        </TableRow>
                      </TableHeader>
              <TableBody>
                {sortedSchools.map((school) => (
                  <TableRow key={school.id} className="border-b border-black/10 hover:bg-slate-50 transition-colors">
                    <TableCell className="font-black py-5 pl-6 text-black">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded border-2 border-black overflow-hidden flex-shrink-0 bg-white flex items-center justify-center">
                          <img 
                            src={getBrandLogo(school.name)} 
                            alt={school.name}
                            className="w-full h-full object-contain px-1"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              if (!target.src.includes('favicons')) {
                                target.src = `https://www.google.com/s2/favicons?domain=gruposaltaedu.com&sz=128`;
                              }
                            }}
                          />
                        </div>
                        <span className="text-sm uppercase tracking-tight">{school.name}</span>
                      </div>
                    </TableCell>
                            <TableCell className="font-mono font-black text-black text-center text-lg">{school.totalStudents}</TableCell>
                            <TableCell className="pr-6 text-right font-black">
                              <div className="flex items-center justify-end gap-3">
                                <span className="font-mono font-black text-xl text-[#008785]">{school.averageGrade.toFixed(1)}</span>
                                <div className="h-3 w-32 bg-slate-100 border border-black/20 hidden lg:block rounded-full overflow-hidden">
                                  <div 
                                    className="h-full" 
                                    style={{ 
                                      width: `${school.averageGrade * 10}%`,
                                      backgroundColor: '#008785'
                                    }} 
                                  />
                                </div>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="students" className="mt-0">
                <Card className="border-2 border-black shadow-none rounded-none overflow-hidden">
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-slate-200 hover:bg-slate-200 border-b-2 border-black">
                          <TableHead className="py-5 pl-6 w-[22%] font-black text-black">NOME DO DIRETOR</TableHead>
                          <TableHead className="py-5 w-[12%] font-black text-black">MARCA</TableHead>
                          <TableHead className="py-5 w-[11%] font-black text-black text-center">MÓDULOS (60%)</TableHead>
                          <TableHead className="py-5 w-[11%] font-black text-black text-center">GESTÃO (10%)</TableHead>
                          <TableHead className="py-5 w-[11%] font-black text-black text-center">AUTOAVALIAÇÃO (5%)</TableHead>
                          <TableHead className="py-5 w-[11%] font-black text-black text-center">APRESENTAÇÃO FINAL (25%)</TableHead>
                          <TableHead className="py-5 w-[8%] font-black text-black text-center">NOTA FINAL</TableHead>
                          <TableHead className="py-5 pr-6 text-right w-[14%] font-black text-black">STATUS</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockStudents.map((student) => (
                          <TableRow key={student.id} className="border-b border-black/10 hover:bg-slate-50">
                            <TableCell className="font-black py-4 pl-6 text-black uppercase text-[11px] truncate leading-tight">{student.name}</TableCell>
                            <TableCell className="text-black font-black text-[10px] uppercase">{student.school}</TableCell>
                            <TableCell className="font-mono text-center font-black text-black">{student.moduleGrade.toFixed(1)}</TableCell>
                            <TableCell className="font-mono text-center font-black text-black">{student.managerEvaluation.toFixed(1)}</TableCell>
                            <TableCell className="font-mono text-center font-black text-black">{student.selfEvaluation.toFixed(1)}</TableCell>
                            <TableCell className="font-mono text-center font-black text-black">{student.finalPresentation.toFixed(1)}</TableCell>
                            <TableCell className="font-mono font-black text-black text-center text-sm bg-slate-50/50">{student.grade.toFixed(1)}</TableCell>
                            <TableCell className="pr-6 text-right">
                              <span className={`px-3 py-1.5 border-2 font-black text-[10px] uppercase rounded-full inline-block min-w-[100px] text-center ${
                                student.status === 'Aprovado' ? 'bg-green-100 text-green-800 border-green-800' : 
                                'bg-red-100 text-red-800 border-red-800'
                              }`}>
                                {student.status}
                              </span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </main>

      <footer className="border-t-4 border-black bg-white px-10 py-8 mt-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-black font-black uppercase tracking-[0.2em]">
        <div className="flex gap-8">
          <span>Grupo Salta Educação</span>
          <span>© 2024 Todos os direitos reservados</span>
        </div>
      </footer>
    </div>
  );
}

function MetricCard({ title, value, icon, description, accentColor }: { 
  title: string, 
  value: string | number, 
  icon: React.ReactNode, 
  description: string,
  accentColor: string
}) {
  return (
    <Card className="rounded-none border-2 border-black shadow-none bg-white relative overflow-hidden group hover:scale-[1.02] transition-transform duration-200" style={{ borderTop: `8px solid ${accentColor}` }}>
      <CardHeader className="pb-1 pt-4">
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.15em] text-black/60">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between pb-6">
        <div className="space-y-0.5">
          <div className="text-5xl font-black text-black tracking-tighter tabular-nums drop-shadow-sm">{value}</div>
          <p className="text-[10px] text-black font-black uppercase tracking-tight">
            {description}
          </p>
        </div>
        <div className="text-black/10 group-hover:text-black/20 transition-colors">
          {React.cloneElement(icon as React.ReactElement, { size: 48 })}
        </div>
      </CardContent>
    </Card>
  );
}
