from django.db import models
    
# Create your models here.
class Exam(models.Model):
      title = models.CharField(max_length=200, verbose_name='عنوان آزمون')
      description = models.TextField(verbose_name='توضیحات')
      created_at = models.DateTimeField(
      auto_now_add=True, verbose_name='تاریخ ایجاد'
  )

      def __str__(self):
       return self.title


class Question(models.Model):
  exam = models.ForeignKey(
      Exam,
      on_delete=models.CASCADE,
      related_name='questions',
      verbose_name='آزمون',
  )
  text = models.TextField(verbose_name='متن سوال')

  def __str__(self):
    return self.text[:50]


class Choice(models.Model):
  question = models.ForeignKey(
      Question,
      on_delete=models.CASCADE,
      related_name='choices',
      verbose_name='سوال',
  )
  text = models.CharField(max_length=255, verbose_name='متن گزینه')
  is_correct = models.BooleanField(default=False, verbose_name='پاسخ صحیح')

  def __str__(self):
    return self.text