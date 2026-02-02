import { Component } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent {
  // Propriété pour le two-way binding
  newSuggestionTitle: string = '';
  newSuggestionCategory: string = 'Technologie';
  
  // Liste statique des suggestions
  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    },
  ];


  // Méthode pour incrémenter les likes
  likeSuggestion(suggestion: Suggestion): void {
    suggestion.nbLikes++;
  }

  // Méthode pour changer le statut
  changeStatus(suggestion: Suggestion, newStatus: 'acceptee' | 'refusee' | 'en_attente'): void {
    suggestion.status = newStatus;
  }

  // Méthode pour ajouter une nouvelle suggestion
  addSuggestion(): void {
    if (this.newSuggestionTitle.trim()) {
      const newSuggestion: Suggestion = {
        id: this.suggestions.length + 1, 
        title: this.newSuggestionTitle,
        description: 'Nouvelle suggestion ajoutée',
        category: this.newSuggestionCategory,
        date: new Date(),
        status: 'en_attente',
        nbLikes: 0
      };
      
      this.suggestions.push(newSuggestion);
      this.newSuggestionTitle = ''; // Réinitialiser
    }
  }

  // Méthode pour supprimer une suggestion
  deleteSuggestion(id: number): void {
    this.suggestions = this.suggestions.filter(s => s.id !== id);
  }

  // Méthode pour obtenir le nom de classe selon le statut
  getStatusClass(status: string): string {
    switch(status) {
      case 'acceptee': return 'status-accepted';
      case 'refusee': return 'status-rejected';
      case 'en_attente': return 'status-pending';
      default: return '';
    }
  }
}