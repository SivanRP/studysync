"use client";
import { useState, useEffect } from 'react';

interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  correctCount: number;
  incorrectCount: number;
  lastReviewed?: Date;
  nextReview?: Date;
}

interface SmartFlashcardsProps {
  sharedCards: any[];
  setSharedCards: (cards: any[]) => void;
}

export function SmartFlashcards({ sharedCards, setSharedCards }: SmartFlashcardsProps) {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [studyMode, setStudyMode] = useState<'all' | 'review' | 'new'>('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Convert shared cards to internal format
  useEffect(() => {
    const newCards = sharedCards.map(card => ({
      id: card.id,
      front: card.front,
      back: card.back,
      category: card.category,
      difficulty: card.difficulty || 'medium',
      correctCount: card.correctCount || 0,
      incorrectCount: card.incorrectCount || 0,
      lastReviewed: card.lastReviewed,
      nextReview: card.nextReview,
    }));
    setCards(newCards);
  }, [sharedCards]);

  // Get filtered cards
  const getFilteredCards = () => {
    return cards.filter(card => {
      const categoryMatch = selectedCategory === 'all' || card.category === selectedCategory;
      
      if (studyMode === 'review') {
        return categoryMatch && card.incorrectCount > 0;
      } else if (studyMode === 'new') {
        return categoryMatch && card.correctCount === 0 && card.incorrectCount === 0;
      }
      
      return categoryMatch;
    });
  };

  const filteredCards = getFilteredCards();
  const currentCard = filteredCards[currentCardIndex] || null;

  // Reset index when filtered cards change
  useEffect(() => {
    if (currentCardIndex >= filteredCards.length) {
      setCurrentCardIndex(0);
    }
  }, [filteredCards.length, currentCardIndex]);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const rateCard = (correct: boolean) => {
    if (!currentCard) return;

    console.log(`Rating card ${currentCard.id} as ${correct ? 'correct' : 'incorrect'}`);

    // Update the card
    const updatedCards = cards.map(card => {
      if (card.id === currentCard.id) {
        const newCorrectCount = correct ? card.correctCount + 1 : card.correctCount;
        const newIncorrectCount = correct ? card.incorrectCount : card.incorrectCount + 1;
        
        const updatedCard = {
          ...card,
          correctCount: newCorrectCount,
          incorrectCount: newIncorrectCount,
          lastReviewed: new Date(),
          nextReview: new Date(Date.now() + (correct ? 24 * 60 * 60 * 1000 : 2 * 60 * 60 * 1000)),
        };
        
        console.log(`Updated: correct=${updatedCard.correctCount}, incorrect=${updatedCard.incorrectCount}`);
        
        // Update difficulty based on performance
        const totalAttempts = updatedCard.correctCount + updatedCard.incorrectCount;
        if (totalAttempts >= 3) {
          const accuracy = updatedCard.correctCount / totalAttempts;
          if (accuracy >= 0.8) {
            updatedCard.difficulty = 'easy';
          } else if (accuracy >= 0.5) {
            updatedCard.difficulty = 'medium';
          } else {
            updatedCard.difficulty = 'hard';
          }
        }
        
        return updatedCard;
      }
      return card;
    });
    
    setCards(updatedCards);

    // Calculate new filtered cards with updated data
    const newFilteredCards = updatedCards.filter(card => {
      const categoryMatch = selectedCategory === 'all' || card.category === selectedCategory;
      
      if (studyMode === 'review') {
        return categoryMatch && card.incorrectCount > 0;
      } else if (studyMode === 'new') {
        return categoryMatch && card.correctCount === 0 && card.incorrectCount === 0;
      }
      
      return categoryMatch;
    });

    // Move to next card using the new filtered cards
    const newIndex = currentCardIndex + 1;
    if (newIndex >= newFilteredCards.length) {
      setCurrentCardIndex(0);
    } else {
      setCurrentCardIndex(newIndex);
    }
    
    setIsFlipped(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'hard': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '🟢';
      case 'medium': return '🟡';
      case 'hard': return '🔴';
      default: return '⚪';
    }
  };

  const categories = ['all', ...Array.from(new Set(cards.map(card => card.category)))];

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-gray-100 to-transparent rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-gray-200 to-transparent rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-transparent via-gray-50 to-transparent rounded-full opacity-10 animate-pulse delay-500"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 p-6 border-b border-gray-200/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Smart Flashcards
          </h2>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Active</span>
          </div>
        </div>
        
        {/* Study Mode Tabs */}
        <div className="flex gap-1 mb-6 bg-gray-100/50 p-1 rounded-xl backdrop-blur-sm">
          {(['all', 'review', 'new'] as const).map(mode => (
            <button
              key={mode}
              onClick={() => {
                setStudyMode(mode);
                setCurrentCardIndex(0);
              }}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 transform ${
                studyMode === mode
                  ? 'bg-white text-gray-900 shadow-lg scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:scale-102'
              }`}
            >
              {mode === 'all' ? 'All Cards' : mode === 'review' ? 'Review' : 'New Cards'}
            </button>
          ))}
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 flex-wrap">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentCardIndex(0);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform ${
                selectedCategory === category
                  ? 'bg-gray-900 text-white shadow-lg scale-105'
                  : 'bg-white/70 text-gray-700 hover:bg-gray-100 hover:scale-102 backdrop-blur-sm'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Progress */}
        <div className="text-center mt-6">
          <div className="inline-flex items-center space-x-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-gray-700 font-medium">
              {filteredCards.length > 0 ? `Card ${currentCardIndex + 1} of ${filteredCards.length}` : 'No cards available'}
            </span>
          </div>
        </div>
      </div>

      {/* Flashcard */}
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-2xl">
          {currentCard ? (
            <div
              className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-gray-200/50"
              onClick={flipCard}
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 text-center">
                <div className="flex justify-between items-center mb-8">
                  <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(currentCard.difficulty)} bg-white/70 backdrop-blur-sm`}>
                    <span>{getDifficultyIcon(currentCard.difficulty)}</span>
                    <span className="capitalize">{currentCard.difficulty}</span>
                  </div>
                  <div className="px-3 py-1 rounded-full text-sm font-medium text-gray-600 bg-gray-100/70 backdrop-blur-sm">
                    {currentCard.category}
                  </div>
                </div>
                
                <div className="min-h-[250px] flex items-center justify-center">
                  <div className="transform transition-all duration-500 group-hover:scale-105">
                    <p className="text-2xl text-gray-900 leading-relaxed font-medium">
                      {isFlipped ? currentCard.back : currentCard.front}
                    </p>
                  </div>
                </div>
                
                <div className="mt-8 flex items-center justify-center space-x-2 text-gray-500 text-sm">
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-pulse"></div>
                  <span>{isFlipped ? 'Click to flip back' : 'Click to reveal answer'}</span>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 border border-gray-200/50 text-center shadow-lg">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📚</span>
              </div>
              <p className="text-gray-600 text-xl font-medium mb-2">No cards available</p>
              <p className="text-gray-400 text-sm">Create some flashcards to get started!</p>
            </div>
          )}

          {/* Rating Buttons */}
          {currentCard && isFlipped && (
            <div className="flex gap-6 justify-center mt-12">
              <button
                onClick={() => rateCard(false)}
                className="group px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-200"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-lg">❌</span>
                  <span>Incorrect</span>
                </div>
              </button>
              <button
                onClick={() => rateCard(true)}
                className="group px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-green-200"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-lg">✅</span>
                  <span>Correct</span>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      {currentCard && (
        <div className="relative z-10 p-6 bg-white/80 backdrop-blur-sm border-t border-gray-200/50">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div className="group">
              <div className="bg-green-100/70 backdrop-blur-sm rounded-xl p-4 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                <div className="text-green-700 font-bold text-2xl mb-1">{currentCard.correctCount}</div>
                <div className="text-green-600 text-sm font-medium">Correct</div>
                <div className="w-full bg-green-200/50 rounded-full h-1 mt-2">
                  <div 
                    className="bg-green-500 h-1 rounded-full transition-all duration-500"
                    style={{ width: `${currentCard.correctCount > 0 ? '100%' : '0%'}` }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="bg-red-100/70 backdrop-blur-sm rounded-xl p-4 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                <div className="text-red-700 font-bold text-2xl mb-1">{currentCard.incorrectCount}</div>
                <div className="text-red-600 text-sm font-medium">Incorrect</div>
                <div className="w-full bg-red-200/50 rounded-full h-1 mt-2">
                  <div 
                    className="bg-red-500 h-1 rounded-full transition-all duration-500"
                    style={{ width: `${currentCard.incorrectCount > 0 ? '100%' : '0%'}` }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="bg-blue-100/70 backdrop-blur-sm rounded-xl p-4 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                <div className="text-blue-700 font-bold text-2xl mb-1">
                  {currentCard.correctCount + currentCard.incorrectCount > 0
                    ? Math.round((currentCard.correctCount / (currentCard.correctCount + currentCard.incorrectCount)) * 100)
                    : 0}%
                </div>
                <div className="text-blue-600 text-sm font-medium">Accuracy</div>
                <div className="w-full bg-blue-200/50 rounded-full h-1 mt-2">
                  <div 
                    className="bg-blue-500 h-1 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${currentCard.correctCount + currentCard.incorrectCount > 0 
                        ? (currentCard.correctCount / (currentCard.correctCount + currentCard.incorrectCount)) * 100 
                        : 0}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}