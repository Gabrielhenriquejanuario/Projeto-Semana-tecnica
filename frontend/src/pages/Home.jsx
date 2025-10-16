import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ExternalLink, Palette, BookOpen, Video, Code, Image, ScrollText, Gamepad2, Sparkles } from 'lucide-react';
import { gameInfo, inspirationSources, gameFeatures } from '../data/mock';

const iconMap = {
  'palette': Palette,
  'book-open': BookOpen,
  'video': Video,
  'code': Code,
  'image': Image,
  'scroll-text': ScrollText,
  'gamepad-2': Gamepad2
};

export const Home = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleSourceClick = (link) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center pixel-corners">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Fontes de Inspiração</h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-orange-400 font-medium">Projeto de Jogo Indie</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
            {gameInfo.title}
          </h2>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            {gameInfo.subtitle}
          </p>
          
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
        </div>
      </section>

      {/* Game Story Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <ScrollText className="w-5 h-5 text-white" />
                </div>
                Sobre o Jogo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 text-lg leading-relaxed">
                {gameInfo.description}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Game Features */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gameFeatures.map((feature) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <div
                  key={feature.id}
                  className="group p-6 bg-slate-900/30 border border-slate-800 rounded-xl hover:border-slate-700 transition-all duration-300 hover:bg-slate-900/50"
                >
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inspiration Sources Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Fontes de Inspiração
            </h3>
            <p className="text-slate-400 text-lg">
              Conheça as ferramentas e referências que deram vida a este projeto
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {inspirationSources.map((source) => {
              const IconComponent = iconMap[source.icon];
              return (
                <Card
                  key={source.id}
                  className="group bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-slate-700 transition-all duration-300 cursor-pointer overflow-hidden"
                  onMouseEnter={() => setHoveredCard(source.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleSourceClick(source.link)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 bg-gradient-to-br ${source.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-white group-hover:text-orange-400 transition-colors duration-300">
                            {source.title}
                          </CardTitle>
                          <CardDescription className="text-slate-500 mt-1">
                            {source.category}
                          </CardDescription>
                        </div>
                      </div>
                      <ExternalLink 
                        className={`w-5 h-5 text-slate-600 group-hover:text-orange-400 transition-all duration-300 ${
                          hoveredCard === source.id ? 'translate-x-1 -translate-y-1' : ''
                        }`} 
                      />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400 leading-relaxed">
                      {source.description}
                    </p>
                    <div className="mt-4">
                      <Button 
                        variant="outline" 
                        className="w-full border-slate-700 hover:border-orange-500 hover:bg-orange-500/10 hover:text-orange-400 text-slate-300 transition-all duration-300"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSourceClick(source.link);
                        }}
                      >
                        Visitar Site
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-semibold">{gameInfo.title}</span>
            </div>
            <p className="text-slate-500 text-sm">
              Desenvolvido com paixão por jogos pixel art
            </p>
            <p className="text-slate-600 text-xs">
              © {new Date().getFullYear()} Todos os direitos reservados
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;